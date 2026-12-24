import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const TOKEN_SHA256 = "59e7785fd5ab7989daffea2b9096005e1278bfd8c169f4d5f680b7c2ec38b559";
const ROLE = /performance marketing|performance marketer|paid media|paid search|paid social|media buyer|\\bppc\\b|\\bsem\\b|growth marketing|acquisition marketing|user acquisition|digital marketing (?:manager|specialist|lead|executive)|demand generation/i;
const INDIA = /\\b(?:india|bengaluru|bangalore|mumbai|bombay|delhi|new delhi|gurugram|gurgaon|noida|hyderabad|pune|chennai|kolkata|ahmedabad|jaipur|kochi|indore|lucknow|chandigarh|patna|ranchi)\\b/i;
const clean = (v: unknown) => typeof v === "string" ? v.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\\s+/g, " ").trim() : "";
const first = (...values: unknown[]) => values.map(clean).find(Boolean) || "";

async function sha256(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
}
function canonicalUrl(value: string) {
  try {
    const u = new URL(value);
    if (!/(^|\\.)linkedin\\.com$/i.test(u.hostname) || !/^\\/jobs\\/view\\//.test(u.pathname)) return "";
    return "https://www.linkedin.com" + u.pathname.replace(/\\/$/, "");
  } catch { return ""; }
}
function postedAt(obj: any, snippet: string): string | null {
  const direct = first(obj.posted_at, obj.postedAt, obj.published_at, obj.publishedAt, obj.datePosted, obj.date, obj.timestamp);
  if (direct) {
    const d = new Date(/^\\d{10,13}$/.test(direct) ? (Number(direct) < 1e12 ? Number(direct) * 1000 : Number(direct)) : direct);
    if (!Number.isNaN(d.getTime())) return d.toISOString();
  }
  const text = (snippet + " " + first(obj.date_label, obj.posted, obj.age)).toLowerCase();
  const now = Date.now();
  const rel = text.match(/(just posted|today|yesterday|\\d+\\s*(?:minute|min|hour|hr|day|week|month)s?\\s*ago)/i);
  if (!rel) return null;
  if (/just posted|today/.test(rel[0])) return new Date(now).toISOString();
  if (/yesterday/.test(rel[0])) return new Date(now - 86400000).toISOString();
  const n = Number(rel[0].match(/\\d+/)?.[0] || 0);
  const unit = rel[0].match(/minute|min|hour|hr|day|week|month/i)?.[0] || "";
  const factor = /min/.test(unit) ? 60000 : /hour|hr/.test(unit) ? 3600000 : /day/.test(unit) ? 86400000 : /week/.test(unit) ? 604800000 : 2592000000;
  return n ? new Date(now - n * factor).toISOString() : null;
}
function extractCandidates(root: any) {
  const found: any[] = [], seen = new Set<any>();
  const visit = (node: any, depth = 0) => {
    if (depth > 8 || node == null) return;
    if (typeof node === "string") {
      const re = /https?:\\/\\/(?:[a-z]{2,3}\\.)?linkedin\\.com\\/jobs\\/view\\/\\d+[^\\s)\\]]*/gi;
      for (const match of node.matchAll(re)) found.push({ url: match[0], title: node.slice(Math.max(0, match.index! - 180), match.index).trim(), snippet: node.slice(match.index! + match[0].length, match.index! + match[0].length + 500) });
      return;
    }
    if (Array.isArray(node)) { for (const item of node) visit(item, depth + 1); return; }
    if (typeof node !== "object" || seen.has(node)) return;
    seen.add(node);
    const url = first(node.url, node.link, node.href, node.job_url, node.jobUrl, node.external_url);
    const title = first(node.title, node.headline, node.name, node.job_title, node.jobTitle);
    const snippet = first(node.snippet, node.description, node.summary, node.text, node.content, node.body);
    if (url && title) found.push({ ...node, url, title, snippet });
    for (const [key, value] of Object.entries(node)) {
      if (["results","items","jobs","data","organic_results","search_results","result","content","pages","records"].includes(key.toLowerCase()) || typeof value === "object" || typeof value === "string") visit(value, depth + 1);
    }
  };
  visit(root);
  const unique = new Map<string, any>();
  for (const item of found) {
    const url = canonicalUrl(first(item.url, item.link, item.href));
    if (url && !unique.has(url)) unique.set(url, { ...item, url });
  }
  return [...unique.values()];
}
function mapJob(item: any) {
  const url = canonicalUrl(item.url);
  if (!url) return null;
  const rawTitle = first(item.title, item.headline, item.job_title);
  const title = rawTitle.replace(/\\s*[-|]\\s*LinkedIn\\s*$/i, "").trim();
  if (!title || !ROLE.test(title)) return null;
  const company = first(item.company, item.company_name, item.companyName, item.employer) ||
    (rawTitle.match(/\\s[-–|]\\s([^|]+?)(?:\\s*\\|\\s*LinkedIn)?$/i)?.[1] || "Company not stated");
  const snippet = first(item.snippet, item.description, item.summary, item.text, item.content);
  const location = first(item.location, item.location_text, item.job_location) ||
    (snippet.match(/(?:\\b(?:India|Bengaluru|Bangalore|Mumbai|Delhi|Gurugram|Noida|Hyderabad|Pune|Chennai|Remote)\\b[^.\\n]{0,80})/i)?.[0] || "");
  const date = postedAt(item, snippet);
  const worldwide = /remote (?:from )?(?:anywhere|worldwide)|work from anywhere|global remote|worldwide remote/i.test(location + " " + snippet);
  const foreignOnly = /United States only|USA only|UK only|Canada only|Germany only|Australia only|US-based only/i.test(location + " " + snippet);
  const eligibility = INDIA.test(location + " " + snippet) ? "india_eligible" :
    (worldwide && !foreignOnly ? "india_eligible" : foreignOnly ? "not_eligible" : "needs_verification");
  const id = url.match(/jobs\\/view\\/(\\d+)/)?.[1] || url;
  return {
    title, company, location_text: location || "Location not stated",
    country_code: INDIA.test(location) ? "IN" : null,
    work_mode: /remote/i.test(location + " " + snippet) ? "remote" : /hybrid/i.test(location + " " + snippet) ? "hybrid" : /on.?site|office/i.test(location + " " + snippet) ? "onsite" : "unknown",
    posted_at: date, posted_date_verified: Boolean(date),
    source_name: "LinkedIn", source_url: url, description: snippet.slice(0, 12000) || null,
    skills: [], relevance_tags: ["Performance Marketing", "Paid Media", "Growth Marketing", "Meta Ads", "Google Ads"].filter(x => (title + " " + snippet).toLowerCase().includes(x.toLowerCase())),
    india_eligibility: eligibility, source_job_id: id, external_id: id,
    source_updated_at: date, last_seen_at: new Date().toISOString(),
    freshness_status: date ? (Date.now() - Date.parse(date) <= 86400000 ? "within_24h" : "older") : "undated"
  };
}
const cors = { "Access-Control-Allow-Origin":"*", "Access-Control-Allow-Methods":"POST, OPTIONS", "Access-Control-Allow-Headers":"content-type" };
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "POST required" }), { status: 405, headers: { ...cors, "content-type":"application/json" } });
  const supplied = new URL(req.url).searchParams.get("token") || "";
  if (!supplied || await sha256(supplied) !== TOKEN_SHA256) return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401, headers: { ...cors, "content-type":"application/json" } });
  const body = await req.json().catch(() => ({}));
  const candidates = extractCandidates(body);
  let inserted = 0, updated = 0, ignored = 0;
  const errors: string[] = [];
  for (const item of candidates) {
    const job = mapJob(item);
    if (!job) { ignored++; continue; }
    const { data: old, error: lookupError } = await db.from("jobs").select("id,first_seen_at").eq("source_url", job.source_url).maybeSingle();
    if (lookupError) { errors.push(lookupError.message); continue; }
    if (old) job.first_seen_at = old.first_seen_at;
    else job.first_seen_at = new Date().toISOString();
    const { data: saved, error } = await db.from("jobs").upsert(job, { onConflict:"source_url" }).select("id").single();
    if (error) { errors.push(error.message); continue; }
    if (old) { updated++; continue; }
    inserted++;
    const { data: profiles } = await db.from("candidate_profiles").select("id");
    for (const profile of profiles || []) {
      await db.from("job_matches").upsert({ user_id:profile.id, job_id:saved.id, status:"preparing", overlap_tags:job.relevance_tags, match_notes:"Automatically queued from LinkedIn public job discovery; not submitted." }, { onConflict:"user_id,job_id", ignoreDuplicates:true });
      const { data: existing } = await db.from("applications").select("id").eq("user_id",profile.id).eq("job_id",saved.id).maybeSingle();
      if (!existing) await db.from("applications").insert({ user_id:profile.id, job_id:saved.id, status:"draft", application_url:job.source_url, notes:"Discovered from LinkedIn public job search. Review eligibility, resume, employer questions and all declarations before submitting. No application has been sent." });
    }
  }
  return new Response(JSON.stringify({ ok:errors.length===0, candidates:candidates.length, inserted, updated, ignored, errors:errors.slice(0,10) }), { headers:{ ...cors, "content-type":"application/json" } });
});
