import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SOURCES = [
  { name: "RBI Press Releases", url: "https://www.rbi.org.in/pressreleases_rss.xml", category: "RBI Updates", weight: 5 },
  { name: "RBI Notifications", url: "https://www.rbi.org.in/notifications_rss.xml", category: "RBI Updates", weight: 5 },
  { name: "SEBI", url: "https://www.sebi.gov.in/sebirss.xml", category: "Financial Regulators", weight: 4 },
  { name: "PIB Government Releases", url: "https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=1", category: "Government and Schemes", weight: 3 },
  { name: "MoSPI Press Releases", url: "https://ipm.mospi.gov.in/Home/GetRssFeed", category: "Economy and Data", weight: 4 }
];
const KEYWORDS = ["rbi","reserve bank","banking","bank","monetary policy","repo rate","inflation","gdp","gva","fiscal","finance","financial","sebi","nabard","insurance","payment system","upi","digital rupee","economy","economic","budget","tax","scheme","ministry","government","imf","world bank","wto","united nations","agriculture","rural","msme","export","import","foreign exchange","forex","liquidity","bond","securities","capital market","regulation","circular","notification","report","index","employment","cpi","wpi","iip","trade"];
function decode(s: string) { return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(Number(n))); }
function clean(s: string) { return decode(s).replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim(); }
function tag(block: string, name: string) { const m=block.match(new RegExp("<"+name+"(?:\\s[^>]*)?>([\\s\\S]*?)</"+name+">","i")); return m?clean(m[1]):""; }
function parse(xml: string) {
 const blocks=xml.match(/<item\b[\s\S]*?<\/item>/gi)||[];
 return blocks.map(b=>({title:tag(b,"title"),description:tag(b,"description")||tag(b,"summary"),url:tag(b,"link")||(b.match(/<link[^>]*href=["']([^"']+)/i)||[])[1]||"",date:tag(b,"pubDate")||tag(b,"published")||tag(b,"updated")})).filter(x=>x.title&&x.url);
}
const EXCLUDE = /appeal no\.?|rti appeal|individual adjudication|personal hearing|recovery certificate|notice of attachment|release order|completion order|tender|procurement|transfer posting|appointment of|event invitation|webinar|conference inaugurated|holiday|routine auction result/i;
const HIGH_SIGNAL = /monetary policy|repo rate|cash reserve ratio|statutory liquidity ratio|banking regulation|rbi directions|regulatory framework|securities market|capital market|investor protection|financial stability|financial inclusion|payment systems?|upi|digital rupee|gdp|gross domestic product|cpi inflation|wpi inflation|index of industrial production|iip|balance of payments|current account deficit|union budget|economic survey|fiscal deficit|government finances|employment|poverty|agriculture|rural development|rural credit|nabard|minimum support price|msp|crop insurance|food security|msme|microfinance|financial markets|annual report|financial stability report|report on currency|handbook of statistics/i;
const MEDIUM_SIGNAL = /scheme|cabinet approves|new guidelines|draft directions|consultation paper|policy announcement|trade data|export|import|forex|foreign exchange|bank credit|npa|non-performing asset|mutual fund|insurance|pension|cooperative bank|regional rural bank|self help group|farmer producer organisation|fpo|irrigation|watershed|livelihood/i;
function relevance(title: string, description: string, weight: number) {
 const text=(title+" "+description).toLowerCase();
 if(EXCLUDE.test(text)) return 0;
 const high=HIGH_SIGNAL.test(text), medium=MEDIUM_SIGNAL.test(text);
 if(!high&&!medium) return 0;
 const evidence=description.trim().length>=180?15:0;
 return Math.min(100,(high?65:45)+evidence+Math.min(10,weight*2));
}
function examsFor(title:string,description:string):string[] {
 const t=(title+" "+description).toLowerCase(); const out=new Set<string>();
 if(/rbi|bank|monetary|inflation|gdp|fiscal|payments?|forex|financial market|financial stability|budget|economy|employment|poverty|msme/.test(t)) out.add("RBI_GRADE_B");
 if(/sebi|securities|capital market|stock exchange|mutual fund|investor|merchant banker|depository/.test(t)) out.add("SEBI_GRADE_A");
 if(/nabard|agriculture|rural|farm|crop|msp|irrigation|livestock|fisher|self help group|fpo/.test(t)) out.add("NABARD_GRADE_A");
 return [...out];
}
function categoryFor(title: string, description: string, fallback: string) {
 const t=(title+" "+description).toLowerCase();
 if(/rbi|reserve bank|repo|monetary policy|banking|liquidity|upi|digital rupee/.test(t)) return "RBI Updates";
 if(/sebi|securities|capital market|mutual fund|stock exchange/.test(t)) return "Financial Regulators";
 if(/nabard|agriculture|rural|msme|farm/.test(t)) return "Financial Regulators";
 if(/imf|world bank|wto|united nations|global|international/.test(t)) return "Reports and Global Economy";
 if(/scheme|cabinet|ministry|government|programme|program/.test(t)) return "Government and Schemes";
 if(/gdp|inflation|cpi|wpi|iip|fiscal|budget|employment|trade|export|import/.test(t)) return "Economy and Data";
 return fallback;
}
Deno.serve(async (req) => {
 if (req.method !== "POST" && req.method !== "GET") return new Response("Method not allowed",{status:405});
 const supabaseUrl=Deno.env.get("SUPABASE_URL")!;
 const serviceKey=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
 if(!supabaseUrl||!serviceKey) return Response.json({error:"Supabase service configuration missing"},{status:500});
 const db=createClient(supabaseUrl,serviceKey);
 const since=new Date(Date.now()-20*60*1000).toISOString();
 const {data:recent}=await db.from("rbi_gk_refresh_runs").select("id").gte("started_at",since).limit(1);
 if(recent?.length) return Response.json({ok:true,skipped:true,reason:"A recent refresh is already running."});
 const {data:run,error:runError}=await db.from("rbi_gk_refresh_runs").insert({status:"running",started_at:new Date().toISOString()}).select("id").single();
 if(runError) return Response.json({error:runError.message},{status:500});
 let fetched=0, inserted=0, updated=0, failures:string[]=[];
 for(const source of SOURCES){
  try{
   const response=await fetch(source.url,{headers:{"user-agent":"AutoApplyAI-RBI-GA/1.0 (+official-source RSS reader)","accept":"application/rss+xml, application/xml, text/xml"},signal:AbortSignal.timeout(15000)});
   if(!response.ok) throw new Error("HTTP "+response.status);
   const xml=await response.text(); const items=parse(xml); fetched+=items.length;
   for(const item of items){
    const score=relevance(item.title,item.description,source.weight);
    if(score<45) continue;
    let publishedAt=item.date?new Date(item.date):new Date();
    if(Number.isNaN(publishedAt.getTime())) publishedAt=new Date();
    const category=categoryFor(item.title,item.description,source.category);\n    const mappedExams=examsFor(item.title,item.description);\n    if(mappedExams.length===0) continue;
    const {data:topic}=await db.from("rbi_gk_topics").select("id").eq("section","general_awareness").eq("subject",category).maybeSingle();
    const description=item.description.slice(0,1800);
    const spokenSummary=description||"Open the original official publication for the full details.";
    const examLabel=mappedExams.map(code=>code==="RBI_GRADE_B"?"RBI Grade B":code==="SEBI_GRADE_A"?"SEBI Grade A":"NABARD Grade A").join(", ");\n    const transcript="आज की General Awareness update. Source: "+source.name+". Topic: "+category+". Headline: "+item.title+". Simple explanation: "+spokenSummary+". Exam angle for "+examLabel+": identify the institution, policy or scheme, affected sector, reference period and reported figures. Important: proposals, recommendations and final notifications are different. Original source जरूर पढ़ें.";
    const categoryBackground:Record<string,string>={
      "RBI Updates":"RBI is India's central bank and regulates monetary policy, banks and payment systems. Read this update in the context of financial stability, inflation, liquidity, banking regulation or customer protection, depending on the announcement.",
      "Financial Regulators":"Financial regulators set rules and supervise institutions and markets. Identify the regulator, the entities covered, the legal instrument and the effective date.",
      "Government and Schemes":"Government schemes and policy decisions usually specify a ministry, target beneficiaries, eligibility, funding and implementation period. Separate Cabinet approval from a scheme's operational guidelines.",
      "Economy and Data":"Economic indicators describe output, prices, employment, trade and public finances. Always note the reference period, whether data are provisional or revised, and the institution that published them.",
      "Reports and Global Economy":"International reports differ by publisher, methodology, coverage and release frequency. Identify the institution, report period, key finding and whether a ranking is comparable across editions."
    };
    const background=categoryBackground[category]||"Identify the institution, the issue being addressed, the affected sector and the date of the official announcement.";
    const examRelevance=examLabel+" focus: identify the institution, policy or scheme, affected sector, reference period and reported figures. Check whether the announcement is a draft, recommendation, approval or final notification. Verify operative details from the original source before memorising.";
    const keyTakeaways=[item.title,spokenSummary].filter(Boolean);
    const learningObjectives=["Explain the official update in simple terms.","Identify the institution and policy area.","Connect the update with the relevant RBI Grade B topic.","Separate confirmed facts from proposals or recommendations."];
    const row={topic_id:topic?.id||null,section:"general_awareness",title:item.title.slice(0,500),summary:(description||"Official update from "+source.name).slice(0,1400),transcript,language:"Hinglish audio · Hindi narration with English exam terms",source_name:source.name,source_url:item.url,published_at:publishedAt.toISOString(),status:"draft",exam_codes:mappedExams,importance_level:score>=65?"high":"medium",content_kind:"current_affairs_brief",source_tier:source.name==="PIB Government Releases"?2:1,audio_script:transcript,audio_duration_seconds:Math.max(30,Math.ceil(transcript.split(/\s+/).length/2.4)),fact_check_notes:"Auto-ingested source brief. Requires human verification of source claim, effective date, figures and syllabus mapping before publication.",beginner_explanation:"In simple terms: "+spokenSummary,background_context:background,exam_relevance:examRelevance,key_takeaways:keyTakeaways,learning_objectives:learningObjectives,difficulty:"beginner",estimated_minutes:2,quality_status:"needs_review",last_verified_at:null,content_version:1,updated_at:new Date().toISOString()};
    const {data:existing}=await db.from("rbi_gk_lessons").select("id").eq("section","general_awareness").eq("source_url",item.url).maybeSingle();
    if(existing){const {error}=await db.from("rbi_gk_lessons").update(row).eq("id",existing.id);if(error) failures.push(source.name+": "+error.message);else updated++;}
    else {const {error}=await db.from("rbi_gk_lessons").insert(row);if(error) failures.push(source.name+": "+error.message);else inserted++;}
   }
  }catch(e){failures.push(source.name+": "+String(e));}
 }

 const {data:channels}=await db.from("rbi_gk_youtube_sources").select("id,channel_name,feed_url").eq("enabled",true).not("feed_url","is",null);
 for(const channel of channels||[]){
  try{
   const response=await fetch(channel.feed_url,{headers:{"user-agent":"AutoApplyAI-RBI-GA/1.0","accept":"application/atom+xml, application/xml"},signal:AbortSignal.timeout(12000)});
   if(!response.ok) throw new Error("YouTube feed HTTP "+response.status);
   const xml=await response.text();
   const entries=xml.split("<entry>").slice(1).map(x=>x.split("</entry>")[0]);
   for(const entry of entries){
    const title=tag(entry,"title");
    const videoId=tag(entry,"yt:videoId");
    const published=tag(entry,"published");
    const link=(entry.split("<link").slice(1).map(x=>x.split(">")[0]).find(x=>x.includes("href="))||"").match(/href=["']([^"']+)/i)?.[1]||"";
    if(!title||!videoId)continue;
    const score=relevance(title,"",3);\n    if(score<45)continue;
    const {error}=await db.from("rbi_gk_youtube_videos").upsert({source_id:channel.id,video_id:videoId,title,video_url:link||"https://www.youtube.com/watch?v="+videoId,published_at:published?new Date(published).toISOString():null,relevance_score:score,updated_at:new Date().toISOString()},{onConflict:"video_id",ignoreDuplicates:true});
    if(error) failures.push(channel.channel_name+": "+error.message);
   }
  }catch(e){failures.push(channel.channel_name+": "+String(e));}
 }
 const status=failures.length===SOURCES.length?"failed":failures.length?"partial":"completed";
 await db.from("rbi_gk_refresh_runs").update({status,finished_at:new Date().toISOString(),items_fetched:fetched,lessons_inserted:inserted,lessons_updated:updated,error_summary:failures.join(" | ").slice(0,3000)||null}).eq("id",run.id);
 return Response.json({ok:status!=="failed",status,sources:SOURCES.length,items_fetched:fetched,lessons_inserted:inserted,lessons_updated:updated,errors:failures});
});