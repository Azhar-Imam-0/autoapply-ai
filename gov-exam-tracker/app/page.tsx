"use client";

import Link from "next/link";
import { redirect } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { BellRing, CalendarDays, CheckCircle2, Clock3, ExternalLink, FileText, Search, RefreshCw, FolderOpen } from "lucide-react";
import updateFeed from "../data/updates.json";
import sourceMonitorFeed from "../data/source-monitor.json";
import directoryFeed from "../data/exam-directory.json";

type Update = { id: string; body: string; title: string; category: string; publishedAt: string; summary: string; applicationStart: string; applicationEnd: string; examDate: string; eligibility: string; officialUrl: string; applicationUrl: string; status: string };
const verifiedUpdates = updateFeed.updates.filter((item) => !/BPSC|Bihar Public Service Commission|Jharkhand/i.test(item.body + " " + item.title)) as Update[];
const jharkhandUpdates = updateFeed.updates.filter((item) => /Jharkhand/i.test(item.body + " " + item.title)) as Update[];
type SourceLead = { id: string; source: string; title: string; url: string; detectedAt: string; reviewStatus: string };
type SourceStatus = { name: string; url: string; status: string; matchingLinks?: number; newLinks?: number; error?: string };
const sourceMonitor = sourceMonitorFeed as { lastChecked: string | null; note: string; firstRunBaseline: boolean; sources: SourceStatus[]; alerts: SourceLead[] };
type Notice = { id?: string; scope?: string; exam: string; body: string; category: string; notification: string; applicationStart?: string; lastDate: string; feeDeadline?: string; vacancies?: string; examDuration?: string; examDate: string; status: "Schedule published" | "Advance intimation" | "Applications open" | "Applications closed" | "Awaiting calendar"; official: string; detail?: string };

const notices: Notice[] = [
  { exam: "Civil Services Examination (Prelims)", body: "UPSC", category: "UPSC", notification: "13 Jan 2027", lastDate: "02 Feb 2027", examDate: "23 May 2027", status: "Schedule published", official: "https://upsc.gov.in/", feeDeadline: "Not released — detailed notice pending", vacancies: "Not released — detailed notice pending", examDuration: "1 day" },
  { exam: "Indian Forest Service (Prelims)", body: "UPSC", category: "UPSC", notification: "13 Jan 2027", lastDate: "02 Feb 2027", examDate: "23 May 2027", status: "Schedule published", official: "https://upsc.gov.in/", feeDeadline: "Not released — detailed notice pending", vacancies: "Not released — detailed notice pending", examDuration: "1 day" },
  { exam: "Indian Economic Service / Indian Statistical Service", body: "UPSC", category: "UPSC", notification: "10 Feb 2027", lastDate: "02 Mar 2027", examDate: "18 Jun 2027", status: "Schedule published", official: "https://upsc.gov.in/", feeDeadline: "Not released — detailed notice pending", vacancies: "Not released — detailed notice pending", examDuration: "3 days" },
  { exam: "Central Armed Police Forces (ACs)", body: "UPSC", category: "Defence", notification: "17 Feb 2027", lastDate: "09 Mar 2027", examDate: "04 Jul 2027", status: "Schedule published", official: "https://upsc.gov.in/", feeDeadline: "Not released — detailed notice pending", vacancies: "Not released — detailed notice pending", examDuration: "1 day" },
  { exam: "Combined Medical Services", body: "UPSC", category: "UPSC", notification: "03 Mar 2027", lastDate: "23 Mar 2027", examDate: "18 Jul 2027", status: "Schedule published", official: "https://upsc.gov.in/", feeDeadline: "Not released — detailed notice pending", vacancies: "Not released — detailed notice pending", examDuration: "1 day" },
  { exam: "NDA & NA Examination (II)", body: "UPSC", category: "Defence", notification: "12 May 2027", lastDate: "01 Jun 2027", examDate: "19 Sep 2027", status: "Schedule published", official: "https://upsc.gov.in/", feeDeadline: "Not released — detailed notice pending", vacancies: "Not released — detailed notice pending", examDuration: "1 day" },
  { exam: "Combined Defence Services (II)", body: "UPSC", category: "Defence", notification: "12 May 2027", lastDate: "01 Jun 2027", examDate: "19 Sep 2027", status: "Schedule published", official: "https://upsc.gov.in/", feeDeadline: "Not released — detailed notice pending", vacancies: "Not released — detailed notice pending", examDuration: "1 day" },
  { exam: "S.O. / Steno (GD-B/GD-I) LDCE — departmental eligibility", body: "UPSC", category: "UPSC", notification: "15 Sep 2027", lastDate: "05 Oct 2027", examDate: "18 Dec 2027", status: "Schedule published", official: "https://upsc.gov.in/", feeDeadline: "Not released — detailed notice pending", vacancies: "Not released — detailed notice pending", examDuration: "2 days" },
  { exam: "CBI (DSP) LDCE — departmental eligibility", body: "UPSC", category: "UPSC", notification: "16 Dec 2026", lastDate: "05 Jan 2027", examDate: "27 Feb 2027", status: "Applications open", official: "https://upsc.gov.in/" },
  { exam: "NDA & NA Examination (I)", body: "UPSC", category: "Defence", notification: "02 Dec 2026", lastDate: "22 Dec 2026", examDate: "11 Apr 2027", status: "Applications closed", official: "https://upsc.gov.in/" },
  { exam: "Combined Defence Services (I)", body: "UPSC", category: "Defence", notification: "02 Dec 2026", lastDate: "22 Dec 2026", examDate: "11 Apr 2027", status: "Applications closed", official: "https://upsc.gov.in/" },
  { exam: "Combined Geo-Scientist (Prelims)", body: "UPSC", category: "UPSC", notification: "02 Sep 2026", lastDate: "22 Sep 2026", examDate: "10 Jan 2027", status: "Applications closed", official: "https://upsc.gov.in/" },
  { exam: "Engineering Services (Prelims)", body: "UPSC", category: "UPSC", notification: "16 Sep 2026", lastDate: "06 Oct 2026", examDate: "31 Jan 2027", status: "Applications closed", official: "https://upsc.gov.in/" },
  { exam: "CISF AC (Executive) LDCE — departmental eligibility", body: "UPSC", category: "Defence", notification: "25 Nov 2026", lastDate: "15 Dec 2026", examDate: "14 Mar 2027", status: "Applications closed", official: "https://upsc.gov.in/" },
  { exam: "SSC CGL / CHSL / MTS / CPO / GD", body: "Staff Selection Commission", category: "SSC", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://ssc.gov.in/" },
  { exam: "IBPS PO / Clerk (CSA) / SO", body: "IBPS", category: "Banking", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://www.ibps.in/" },
  { exam: "IBPS RRB Officer / Office Assistant", body: "IBPS", category: "Banking", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://www.ibps.in/" },
  { exam: "SBI PO / Junior Associate", body: "State Bank of India", category: "Banking", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://sbi.bank.in/web/careers" },
  { exam: "RBI Grade B / Assistant", body: "Reserve Bank of India", category: "Banking", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://opportunities.rbi.org.in/" },
  { exam: "NABARD Grade A / B", body: "NABARD", category: "Banking", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://www.nabard.org/" },
  { exam: "SEBI Grade A — 2026 recruitment", body: "SEBI", category: "Banking", notification: "23 Dec 2026 (advance intimation)", applicationStart: "29 Jan 2027", lastDate: "Not announced", feeDeadline: "Not announced in advance intimation", vacancies: "184 total: General 125 · Legal 26 · IT 10 · Research 10 · Official Language 5 · Electrical 4 · Civil 4", examDuration: "Not announced", examDate: "Not announced", status: "Advance intimation", official: "https://www.sebi.gov.in/sebi_data/careerfiles/dec-2026/1798022178792.pdf" },
  { exam: "LIC AAO / ADO / Assistant", body: "Life Insurance Corporation", category: "Insurance", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://licindia.in/" },
  { exam: "NIACL AO / Assistant", body: "New India Assurance", category: "Insurance", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://www.newindia.co.in/" },
  { exam: "RRB NTPC / Group D / ALP / JE", body: "Railway Recruitment Boards", category: "Railways", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://www.rrbcdg.gov.in/" },
  { exam: "CTET / UGC NET", body: "CBSE / NTA", category: "Teaching", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://ctet.nic.in/" },
  { exam: "BPSC Combined Competitive Examination", body: "Bihar Public Service Commission", category: "State PSC", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://bpsc.bihar.gov.in/" },
  { exam: "JPSC Combined Civil Services", body: "Jharkhand Public Service Commission", category: "State PSC", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://www.jpsc.gov.in/" },
];

const directoryNotices = directoryFeed.exams as unknown as Notice[];
const replacedLegacyNames = new Set([
  "SSC CGL / CHSL / MTS / CPO / GD", "IBPS PO / Clerk (CSA) / SO",
  "IBPS RRB Officer / Office Assistant", "SBI PO / Junior Associate",
  "RBI Grade B / Assistant", "NABARD Grade A / B", "LIC AAO / ADO / Assistant",
  "NIACL AO / Assistant", "RRB NTPC / Group D / ALP / JE", "CTET / UGC NET",
  "BPSC Combined Competitive Examination", "JPSC Combined Civil Services"
]);
const cycleSpecificIds = new Set(["upsc-cse","upsc-ifos","upsc-ies","upsc-iss","upsc-capf","upsc-cms","upsc-nda","upsc-cds","upsc-ese","upsc-geo"]);
const allNotices = [...notices.filter((item) => !replacedLegacyNames.has(item.exam)), ...directoryNotices.filter((item) => item.id !== "sebi-a" && !cycleSpecificIds.has(item.id || ""))];

const portals = [
  ["UPSC", "Union Public Service Commission", "https://upsc.gov.in/"],
  ["SSC", "Staff Selection Commission", "https://ssc.gov.in/"],
  ["IBPS", "Institute of Banking Personnel Selection", "https://www.ibps.in/"],
  ["SBI Careers", "State Bank of India recruitment", "https://sbi.bank.in/web/careers"],
  ["RBI Opportunities", "Reserve Bank of India recruitment", "https://opportunities.rbi.org.in/"],
  ["NABARD", "National Bank for Agriculture and Rural Development", "https://www.nabard.org/"],
  ["SEBI", "Securities and Exchange Board of India", "https://www.sebi.gov.in/"],
  ["Railway RRB", "Railway Recruitment Boards", "https://www.rrbcdg.gov.in/"],
  ["LIC", "Life Insurance Corporation recruitment", "https://licindia.in/"],
  ["NIACL", "New India Assurance recruitment", "https://www.newindia.co.in/"],
  ["CTET", "Central Teacher Eligibility Test", "https://ctet.nic.in/"],
  ["NTA", "National Testing Agency", "https://nta.ac.in/"],
  ["JPSC", "Jharkhand Public Service Commission", "https://www.jpsc.gov.in/"],
  ["UPSC Apply", "UPSC online application portal", "https://upsconline.nic.in/"],
];

const categories = ["All", "UPSC", "SSC", "Banking", "Regulators", "Railways", "Insurance", "Defence", "Teaching", "Research / Science", "PSU / Technical", "Central Recruitment", "Postal"];
const statusClass = (status: string) => status === "Applications open" ? "epn-status epn-open" : status === "Schedule published" ? "epn-status epn-scheduled" : status === "Advance intimation" ? "epn-status epn-intimation" : status === "Applications closed" ? "epn-status epn-closed" : "epn-status epn-pending";

const NOTIFICATION_SEEN_KEY = "govexamtracker-seen-notification-ids-v1";


export function GovernmentNotificationsPage({ activePage = "all-india" }: { activePage?: "all-india" | "jharkhand" | "eligibility" }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [seenNotificationIds, setSeenNotificationIds] = useState<string[] | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(NOTIFICATION_SEEN_KEY);
      const seen = saved ? (JSON.parse(saved) as string[]) : verifiedUpdates.map((item) => item.id);
      setSeenNotificationIds(seen);
    } catch {
      setSeenNotificationIds(verifiedUpdates.map((item) => item.id));
    }
  }, []);

  const unreadUpdates = seenNotificationIds === null ? [] : verifiedUpdates.filter((item) => !seenNotificationIds.includes(item.id));
  const visibleSourceAlerts = sourceMonitor.alerts.filter((item) => /recruit|vacanc|advert|notification|interview|exam|selected|result|corrigend|schedule/i.test(item.title + " " + item.url) && !/\/web\/careers\/(?:$|best-in-class-benefits|brand-sbi)/i.test(item.url)).slice(0, 15);
  const centralSourceStatuses = sourceMonitor.sources.filter((item) => !/JPSC|JSSC|Jharkhand/i.test(item.name));
  const visibleCentralAlerts = visibleSourceAlerts.filter((item) => !/JPSC|JSSC|Jharkhand/i.test(item.source));
  const visibleJharkhandAlerts = visibleSourceAlerts.filter((item) => /JPSC|JSSC|Jharkhand/i.test(item.source));
  const jharkhandSourceStatuses = sourceMonitor.sources.filter((item) => /JPSC|JSSC|Jharkhand/i.test(item.name));

  const markAllNotificationsRead = () => {
    const allIds = verifiedUpdates.map((item) => item.id);
    setSeenNotificationIds(allIds);
    try { window.localStorage.setItem(NOTIFICATION_SEEN_KEY, JSON.stringify(allIds)); } catch {}
  };

  const filtered = useMemo(() => allNotices.filter((n) => (category === "All" || n.category === category) && (status === "All" || n.status === status) && (n.exam + " " + n.body).toLowerCase().includes(query.toLowerCase())), [category, status, query]);
  const announced = allNotices.filter((n) => n.status !== "Awaiting calendar").length;
  return <main className="epn-page">
    <header className="epn-header"><div className="epn-brand"><span className="epn-mark">G</span><span>GovExam Tracker<small>OFFICIAL NOTIFICATION WATCH</small></span></div><div className="epn-header-actions"><span className="epn-header-date">India · Updated {updateFeed.lastChecked}</span><div className="epn-notification-wrap"><button type="button" className="epn-notification-bell" aria-label={unreadUpdates.length ? `${unreadUpdates.length} unread notifications` : "Notifications"} aria-expanded={notificationOpen} onClick={() => setNotificationOpen((open) => !open)}><BellRing size={19}/>{unreadUpdates.length > 0 && <span className="epn-notification-count">{unreadUpdates.length > 99 ? "99+" : unreadUpdates.length}</span>}</button>{notificationOpen && <div className="epn-notification-panel"><div className="epn-notification-panel-head"><div><b>Notifications</b><small>{unreadUpdates.length ? `${unreadUpdates.length} new update${unreadUpdates.length === 1 ? "" : "s"}` : "You are all caught up"}</small></div><button type="button" onClick={markAllNotificationsRead} disabled={unreadUpdates.length === 0}>Mark all as read</button></div>{verifiedUpdates.length === 0 ? <p className="epn-notification-empty">No recruitment updates yet.</p> : <div className="epn-notification-items">{verifiedUpdates.slice(0, 6).map((item) => <a href={item.officialUrl} target="_blank" rel="noreferrer" key={item.id} className={unreadUpdates.some((unread) => unread.id === item.id) ? "epn-notification-item epn-notification-unread" : "epn-notification-item"} onClick={() => { if (!seenNotificationIds?.includes(item.id)) { const next = [...(seenNotificationIds ?? []), item.id]; setSeenNotificationIds(next); try { window.localStorage.setItem(NOTIFICATION_SEEN_KEY, JSON.stringify(next)); } catch {} } }}><span className="epn-notification-dot"/><span><b>{item.title}</b><small>{item.body} · {item.publishedAt}</small></span></a>)}</div>}</div>}</div></div></header>
    <section className="epn-hero"><div><span className="epn-kicker"><BellRing size={14}/> YOUR GOVERNMENT EXAM DASHBOARD · 2027</span><h1>Find your next<br/><em>government opportunity.</em></h1><p>Track verified notifications, application windows and exam dates across central, banking, regulatory and state recruitments.</p><div className="epn-hero-note"><CheckCircle2 size={15}/> Official dates are separated from tentative or awaited information.</div></div><div className="epn-hero-icon"><CalendarDays size={58}/><span>2027</span></div></section>
    <div className="epn-stats"><div><b>{allNotices.length}</b><span>Exams tracked</span></div><div><b>{announced}</b><span>With official schedule dates</span></div><div><b>{allNotices.length-announced}</b><span>Awaiting 2027 calendar</span></div></div>
    <nav className="epn-folder-nav" aria-label="Exam tracker folders">
      <a className={activePage === "all-india" ? "epn-folder-active" : ""} href="/all-india-exams"><FolderOpen size={16}/> All India Govt Exams</a>
      <a className={activePage === "jharkhand" ? "epn-folder-active" : ""} href="/jharkhand-exams"><FolderOpen size={16}/> Jharkhand Exams</a>
      <a className={activePage === "eligibility" ? "epn-folder-active" : ""} href="/eligibility"><FolderOpen size={16}/> Eligibility</a>
      
    </nav>
    {activePage === "all-india" && <section className="epn-section" id="all-india-exams">
      <div className="epn-section-heading"><div><span className="epn-kicker">NATIONAL EXAM TRACKER</span><h2>All India Government Exams</h2><p>Central government, banking, insurance, regulatory, railway, defence and national recruitment examinations. State-specific recruitments are listed separately below.</p></div><a className="epn-calendar-source" href="https://upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf" target="_blank" rel="noreferrer"><FileText size={15}/> UPSC 2027 Calendar <ExternalLink size={13}/></a></div>
      <div className="epn-filters"><label className="epn-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by exam, organisation or keyword"/></label><select value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filter category">{categories.filter(c=>c!=="State PSC").map(c=><option key={c}>{c}</option>)}</select><select value={status} onChange={e=>setStatus(e.target.value)} aria-label="Filter status">{["All","Applications open","Advance intimation","Schedule published","Applications closed","Awaiting calendar"].map(s=><option key={s}>{s}</option>)}</select></div><div className="epn-results-bar"><span><b>{allNotices.filter(n=>n.scope!=="jharkhand" && n.category!=="State PSC").filter(n=>(category==="All"||n.category===category)&&(status==="All"||n.status===status)&&(n.exam+" "+n.body).toLowerCase().includes(query.toLowerCase())).length}</b> exams match your filters</span>{(query||category!=="All"||status!=="All")&&<button type="button" onClick={()=>{setQuery("");setCategory("All");setStatus("All")}}>Clear filters <span>×</span></button>}</div>
      <p className="epn-disclaimer"><Clock3 size={14}/> “Awaiting calendar” means the recruiting authority has not published dates yet. Select a status to focus on open applications, announced schedules or upcoming notifications. Always use the official source before applying.</p>
      <div className="epn-table-wrap"><table className="epn-table"><thead><tr><th>Examination</th><th>Notification</th><th>Application opens</th><th>Application deadline</th><th>Fee deadline</th><th>Vacancies</th><th>Exam duration</th><th>Exam date</th><th>Status</th><th>Official</th></tr></thead><tbody>{allNotices.filter(n=>n.scope!=="jharkhand" && n.category!=="State PSC").filter(n=>(category==="All"||n.category===category)&&(status==="All"||n.status===status)&&(n.exam+" "+n.body).toLowerCase().includes(query.toLowerCase())).map(n=><tr key={n.exam}><td data-label="Examination"><b>{n.exam}</b><small>{n.body}</small></td><td data-label="Notification">{n.notification}</td><td data-label="Application opens">{n.applicationStart || "—"}</td><td data-label="Application deadline">{n.lastDate}</td><td data-label="Fee deadline">{n.feeDeadline || (n.status === "Applications open" || n.status === "Applications closed" ? "See notification" : "Not announced")}</td><td data-label="Vacancies">{n.vacancies || (n.status === "Schedule published" ? "Awaiting detailed notice" : "—")}</td><td data-label="Exam duration">{n.examDuration || "—"}</td><td data-label="Exam date">{n.examDate}</td><td data-label="Status"><span className={statusClass(n.status)}>{n.status}</span></td><td data-label="Official"><a href={n.official} target="_blank" rel="noreferrer" aria-label={"Official website for "+n.exam}>View <ExternalLink size={13}/></a></td></tr>)}{allNotices.filter(n=>n.scope!=="jharkhand" && n.category!=="State PSC").filter(n=>(category==="All"||n.category===category)&&(status==="All"||n.status===status)&&(n.exam+" "+n.body).toLowerCase().includes(query.toLowerCase())).length===0&&<tr><td colSpan={10} className="epn-empty">No exams match these filters. Try changing your search or clearing filters.</td></tr>}</tbody></table></div>
    </section>}
    {activePage === "jharkhand" && <section className="epn-section" id="jharkhand-exams">
      <div className="epn-section-heading"><div><span className="epn-kicker">STATE RECRUITMENT TRACKER</span><h2>Jharkhand Government Exams</h2><p>JPSC, JSSC and Jharkhand department recruitments. Entries marked “Awaiting calendar” are exam streams to monitor, not claims that a notification is currently open.</p></div><a className="epn-calendar-source" href="https://www.jssc.nic.in/" target="_blank" rel="noreferrer"><FileText size={15}/> JSSC official portal <ExternalLink size={13}/></a></div>
      <div className="epn-table-wrap"><table className="epn-table"><thead><tr><th>Examination / recruitment</th><th>Notification</th><th>Last date</th><th>Exam date</th><th>Status</th><th>Official</th></tr></thead><tbody>
        {allNotices.filter(n=>n.scope==="jharkhand").filter(n=>(status==="All"||n.status===status)&&(n.exam+" "+n.body).toLowerCase().includes(query.toLowerCase())).map(n=><tr key={n.exam}><td><b>{n.exam}</b><small>{n.body}</small></td><td>{n.notification}</td><td>{n.lastDate}</td><td>{n.examDate}</td><td><span className={statusClass(n.status)}>{n.status}</span></td><td><a href={n.official} target="_blank" rel="noreferrer" aria-label={"Official website for "+n.exam}><ExternalLink size={16}/></a></td></tr>)}
      </tbody></table></div>
      {jharkhandUpdates.length > 0 && <section className="epn-section"><div className="epn-section-heading"><div><span className="epn-kicker">JHARKHAND RECRUITMENT UPDATES</span><h2>Latest Jharkhand notices</h2><p>Updates from Jharkhand authorities are kept separate from the Central / All-India feed.</p></div></div><div className="epn-updates-list">{jharkhandUpdates.map(u=><article className="epn-update-card" key={u.id}><div className="epn-update-top"><span className="epn-update-body">{u.body}</span><span className="epn-update-status">{u.status}</span><time>{u.publishedAt}</time></div><h3>{u.title}</h3><p>{u.summary}</p><p className="epn-update-eligibility"><b>Eligibility:</b> {u.eligibility}</p><div className="epn-update-links"><a href={u.officialUrl} target="_blank" rel="noreferrer">Official notice <ExternalLink size={13}/></a><a href={u.applicationUrl} target="_blank" rel="noreferrer">Recruitment / application page <ExternalLink size={13}/></a></div></article>)}</div></section>}
      <section className="epn-section"><div className="epn-section-heading"><div><span className="epn-kicker">JHARKHAND OFFICIAL-SOURCE MONITOR</span><h2>JPSC, JSSC & department links</h2><p>Latest link changes from Jharkhand recruitment authorities. New links are leads and must be verified against the original notice.</p></div><a className="epn-calendar-source" href="/api/refresh"><RefreshCw size={15}/> Manual refresh <ExternalLink size={13}/></a></div><div className="epn-hero-note"><CheckCircle2 size={15}/> {jharkhandSourceStatuses.filter(item=>item.status==="checked").length}/{jharkhandSourceStatuses.length} Jharkhand sources checked successfully.</div>{visibleJharkhandAlerts.length===0?<p className="epn-disclaimer">No new matching Jharkhand links are currently shown. Check JPSC and JSSC portals for the latest notices.</p>:<div className="epn-updates-list">{visibleJharkhandAlerts.map(item=><article className="epn-update-card" key={item.id}><div className="epn-update-top"><span className="epn-update-body">{item.source}</span><span className="epn-update-status">Needs verification</span><time>{item.detectedAt}</time></div><h3>{item.title}</h3><div className="epn-update-links"><a href={item.url} target="_blank" rel="noreferrer">Open official link <ExternalLink size={13}/></a></div></article>)}</div>}<div className="epn-portal-grid">{jharkhandSourceStatuses.map(source=><div className="epn-portal" key={source.name}><span><b>{source.name}</b><small>{source.status==="checked"?`${source.matchingLinks??0} matching links · ${source.newLinks??0} new`:"Awaiting first check"}</small></span><a href={source.url} target="_blank" rel="noreferrer"><ExternalLink size={16}/></a></div>)}</div></section>
      <p className="epn-disclaimer"><Clock3 size={14}/> Jharkhand vacancies, domicile/reservation rules, local-language requirements and dates must be confirmed from the relevant JPSC/JSSC department notification. This directory does not imply an active application window.</p>
    </section>}
    {activePage === "eligibility" && <section id="personal-eligibility" className="epn-section epn-eligible-section">
      <div className="epn-section-heading"><div><span className="epn-kicker">PERSONAL ELIGIBILITY CHECK</span><h2>Exams You Are Eligible For</h2><p>Profile: DOB 12 January 1999 · OBC (Non-Creamy Layer) · B.F.Tech, Apparel Production & Fashion Management, NIFT Kolkata · 77%.</p></div><span className="epn-eligible-count">Age + education matched</span></div>
      <section className="epn-open-apps" aria-labelledby="epn-open-apps-title">
        <div className="epn-open-apps-heading">
          <div>
            <span className="epn-kicker">YOUR NEXT ACTIONS</span>
            <h3 id="epn-open-apps-title">Applications open now</h3>
            <p>Verified application windows that appear to match your age and education profile. Check each condition before paying the fee.</p>
          </div>
          <span className="epn-open-apps-count">2 applications</span>
        </div>
        <div className="epn-open-apps-list">
          
          <article className="epn-open-app-card">
            <div className="epn-open-app-top"><span className="epn-open-app-status">APPLICATION OPEN</span><span className="epn-open-app-deadline">Deadline · 11 Jan 2027</span></div>
            <div className="epn-open-app-title-row"><div><span className="epn-open-app-org">National Bank for Agriculture and Rural Development</span><h4>Assistant Manager · Grade A (RDBS General)</h4><span className="epn-open-app-advt">Recruitment 2026</span></div><span className="epn-open-app-vacancies">158 <small>all streams</small></span></div>
            <div className="epn-open-app-facts"><span>Phase I · 1 Feb 2027</span><span>Any bachelor's degree</span><span>Minimum 60% marks</span></div>
            <div className="epn-open-app-match"><span className="epn-open-app-match-label">PROFILE MATCH</span><b>Age and academic criteria appear to match.</b><p>Your B.F.Tech degree and 77% marks meet the RDBS General academic threshold. Your DOB falls within the stated 21–30 age band.</p></div>
            <details className="epn-open-app-details"><summary>Important conditions before applying</summary><p>Select RDBS General, not a specialist stream. Confirm NIFT Kolkata degree recognition, Indian nationality and the required OBC-NCL certificate conditions if claiming category benefits.</p></details>
            <div className="epn-open-app-actions"><a className="epn-apply-primary" href="https://ibpsreg.ibps.in/nabrdamdec26/" target="_blank" rel="noreferrer">Apply online <ExternalLink size={14}/></a><a href="https://www.nabard.org/auth/writereaddata/CareerNotices/2144954755Final%20Advertisement%20Grade%20A%20-%202026.pdf" target="_blank" rel="noreferrer">Read notification <FileText size={14}/></a></div>
          </article>
          <article className="epn-open-app-card">
            <div className="epn-open-app-top"><span className="epn-open-app-status">APPLICATION OPEN</span><span className="epn-open-app-deadline">Deadline · 14 Jan 2027</span></div>
            <div className="epn-open-app-title-row"><div><span className="epn-open-app-org">United India Insurance Company</span><h4>Assistant Recruitment 2026</h4><span className="epn-open-app-advt">State / UT-wise vacancies</span></div><span className="epn-open-app-vacancies">400 <small>vacancies</small></span></div>
            <div className="epn-open-app-facts"><span>Tier I · 20 Feb 2027</span><span>Any bachelor's degree</span><span>21–30 years (age band)</span></div>
            <div className="epn-open-app-match"><span className="epn-open-app-match-label">PROFILE MATCH</span><b>Age and education requirements appear to match.</b><p>Your DOB and B.F.Tech degree meet the basic age and graduation criteria. OBC-NCL relaxation is not needed for the basic age test.</p></div>
            <details className="epn-open-app-details"><summary>Important conditions before applying</summary><p>You must select only one State/UT and be able to read, write and speak its prescribed regional language. Delhi may be a Hindi-language option; verify the state-wise vacancy table and Central OBC-NCL eligibility before selecting OBC reservation. Do not select Karnataka unless you meet the Kannada requirement.</p></details>
            <div className="epn-open-app-actions"><a className="epn-apply-primary" href="https://ibpsreg.ibps.in/uiiclajul26/" target="_blank" rel="noreferrer">Apply online <ExternalLink size={14}/></a><a href="https://uiic.co.in/web/sites/default/files/Recruitment_UiiC/Uiic-assistant-notification-2026.pdf" target="_blank" rel="noreferrer">Read notification <FileText size={14}/></a></div>
          </article>
        </div>
        <div className="epn-open-app-note"><b>Jharkhand opportunities:</b> No currently open generalist Jharkhand application matching this degree profile has been confirmed in the latest check. Specialist posts and closed recruitment stages are not listed as apply-now opportunities.</div>
        <p className="epn-open-app-checked">Last checked · 29 December 2026 · Confirm status on the official portal before submission.</p>
      </section>
      <div className="epn-eligible-grid">
        {[
          {name:"UPSC Civil Services Examination",rule:"Age and education match: OBC upper-age limit is 35 years for the 2026 cycle; recognised bachelor's degree in any discipline.",detail:"Your DOB and degree fit these checks. OBC candidates have up to 9 attempts. Nationality, Central OBC-NCL certificate, attempt history and the exact cut-off date must still be confirmed.",url:"https://upsc.gov.in/"},
          {name:"SSC Combined Graduate Level (CGL)",rule:"Age and education match for the general graduate-post groups after applicable OBC relaxation; bachelor's degree required for most posts.",detail:"Your DOB fits the age bands after OBC relaxation. Statistical/JSO and specialised posts may require specific subjects; check each post separately.",url:"https://ssc.gov.in/"},
          {name:"RBI Grade B — General",rule:"2026 age limit: up to 33 years for eligible OBC candidates; graduation minimum 60%.",detail:"Your DOB and 77% meet these age and marks checks. Confirm nationality, recognised-university status and the prescribed OBC-NCL certificate.",url:"https://www.rbi.org.in/scripts/BS_ViewContent.aspx?Id=4997"},
          {name:"RBI Grade A — General",rule:"Published age and graduation criteria appear to match your DOB and 77% score.",detail:"Confirm the exact stream, degree recognition, nationality and certificate conditions against the complete cycle notification.",url:"https://www.rbi.org.in/scripts/BS_ViewContent.aspx?Id=5241"},
          {name:"SEBI Grade A — General",rule:"Advance notice: General stream accepts qualifying graduation with 60%; OBC age relaxation applies.",detail:"Your DOB and 77% match the stated checks. This is based on the advance intimation; verify the detailed advertisement before applying.",url:"https://www.sebi.gov.in/sebiweb/about/AboutAction.do?doVacancies=yes"},
          {name:"NABARD Grade A — General (RDBS)",rule:"The cited generalist route accepts a bachelor's degree in any subject with 60%; OBC age relaxation applies.",detail:"Your DOB and 77% meet the stated age/marks checks. Recheck the current cycle's exact qualification and cut-off date.",url:"https://www.nabard.org/"},
          {name:"SBI Probationary Officer (PO)",rule:"Graduation in any discipline; the cited cycle allows OBC age relaxation up to 3 years.",detail:"Your DOB and B.F.Tech degree fit the usual age and education conditions. Confirm the cycle-specific cut-off and passing-date rule.",url:"https://sbi.bank.in/web/careers/probationary-officers"},
          {name:"IBPS PO / Management Trainee",rule:"Graduation in any discipline; OBC age relaxation generally applies up to 3 years.",detail:"Your DOB and degree fit the usual age and education rules. Confirm the specific year's cut-off date and certificate requirements.",url:"https://www.ibps.in/"},
          {name:"SBI Junior Associate (Clerk)",rule:"Graduation in any discipline; usual OBC-relaxed upper age limit is 31 years.",detail:"Your DOB and degree fit the usual age and education conditions. State/UT language proficiency and the cycle cut-off still need confirmation.",url:"https://sbi.bank.in/web/careers"},
          {name:"IBPS RRB Officer Scale I / Office Assistant",rule:"Graduation in any discipline; usual age bands with OBC relaxation appear to include your DOB.",detail:"Local language, nationality, cycle-specific cut-off and OBC certificate conditions remain to be checked.",url:"https://www.ibps.in/"},
          {name:"LIC AAO / ADO — Generalist",rule:"Generalist routes generally accept graduation; OBC age relaxation applies subject to the specific notice.",detail:"Your degree and DOB are a likely match for generalist routes. Specialist routes require relevant qualifications and are not included.",url:"https://licindia.in/careers"}
        ].map((exam)=><article className="epn-eligible-card" key={exam.name}>
          <div className="epn-eligible-card-head"><b>{exam.name}</b><span>Age + education matched</span></div>
          <strong>{exam.rule}</strong><p>{exam.detail}</p>
          <a href={exam.url} target="_blank" rel="noreferrer">Official recruitment / eligibility <ExternalLink size={12}/></a>
        </article>)}
      </div>
      <div className="epn-eligible-note"><b>Read this status carefully.</b> These are strong profile matches based on your supplied DOB, OBC-NCL category and education, not unconditional application clearance. Confirm Indian nationality where required, Central OBC list inclusion, a valid non-creamy-layer certificate, attempt history, exact notification cut-off dates, degree recognition and post-specific conditions. Defence, technical, statistical, teaching and state-domicile posts are not automatically included.</div>
    </section>}

    
    {activePage === "all-india" && <>
    <section className="epn-section">
      <div className="epn-section-heading"><div><span className="epn-kicker">AUTOMATED OFFICIAL-SOURCE MONITOR</span><h2>New links detected by the agent</h2><p>Checks official recruitment portals twice daily. New links are leads for review, not confirmed notifications. Last check: {sourceMonitor.lastChecked || "First run pending"}.</p></div><a className="epn-calendar-source" href="/api/refresh" aria-label="Open the manual official-source refresh workflow"><RefreshCw size={15}/> Manual refresh <ExternalLink size={13}/></a></div>
      <div className="epn-hero-note"><CheckCircle2 size={15}/> {sourceMonitor.note} <span> · {centralSourceStatuses.filter(s=>s.status==="checked").length}/{centralSourceStatuses.length} central sources checked successfully</span></div>
      {visibleCentralAlerts.length === 0 ? <p className="epn-disclaimer">{sourceMonitor.firstRunBaseline ? "The agent will establish its first baseline on its initial run. New links found on later runs will appear here." : "No new matching links have been detected since the last baseline."}</p> : <div className="epn-updates-list">{visibleCentralAlerts.map(item=><article className="epn-update-card" key={item.id}>
        <div className="epn-update-top"><span className="epn-update-body">{item.source}</span><span className="epn-update-status">Needs verification</span><time>{item.detectedAt}</time></div>
        <h3>{item.title}</h3><p>New matching link detected on the official {item.source} portal. Open it and verify the original notice, dates and eligibility before relying on it.</p>
        <div className="epn-update-links"><a href={item.url} target="_blank" rel="noreferrer">Open detected official link <ExternalLink size={13}/></a></div>
      </article>)}</div>}
      <div className="epn-portal-grid">{centralSourceStatuses.map(source=><div className="epn-portal" key={source.name}><span><b>{source.name}</b><small>{source.status === "checked" ? `${source.matchingLinks ?? 0} matching links · ${source.newLinks ?? 0} new` : `Check failed: ${source.error || "Unknown error"}`}</small></span><a href={source.url} target="_blank" rel="noreferrer" aria-label={`Open ${source.name} official portal`}><ExternalLink size={16}/></a></div>)}</div>
    </section>
    <section className="epn-section">
      <div className="epn-section-heading"><div><span className="epn-kicker">LATEST VERIFIED UPDATES</span><h2>Recruitment announcements</h2><p>New notices, corrigenda and recruitment updates verified against official source documents. Latest check: {updateFeed.lastChecked}.</p></div></div>
      <div className="epn-updates-list">{verifiedUpdates.map(u=><article className="epn-update-card" key={u.id}>
        <div className="epn-update-top"><span className="epn-update-body">{u.body}</span><span className="epn-update-status">{u.status}</span><time>{u.publishedAt}</time></div>
        <h3>{u.title}</h3><p>{u.summary}</p>
        <div className="epn-update-meta"><span><b>Apply from:</b> {u.applicationStart}</span><span><b>Last date:</b> {u.applicationEnd}</span><span><b>Exam:</b> {u.examDate}</span></div>
        <p className="epn-update-eligibility"><b>Eligibility:</b> {u.eligibility}</p>
        <div className="epn-update-links"><a href={u.officialUrl} target="_blank" rel="noreferrer">Official notice <ExternalLink size={13}/></a><a href={u.applicationUrl} target="_blank" rel="noreferrer">Recruitment / application page <ExternalLink size={13}/></a></div>
      </article>)}</div>
    </section>
    <section className="epn-section epn-portals-section"><div className="epn-section-heading"><div><span className="epn-kicker">SEPARATE OFFICIAL LINKS DIRECTORY</span><h2>Official websites & application portals</h2><p>Use these recruiting-authority websites for original notifications, PDFs, application forms, admit cards and results.</p></div></div><div className="epn-portal-grid">{portals.map(([name, desc, url])=><a className="epn-portal" href={url} target="_blank" rel="noreferrer" key={name}><span><b>{name}</b><small>{desc}</small></span><ExternalLink size={16}/></a>)}</div></section>
    <footer className="epn-footer"><span>GovExam Tracker · Government Recruitment Notifications</span><span>Last checked: {updateFeed.lastChecked} · Always verify dates and eligibility on the official portal.</span></footer>
    </>}
  </main>;
}

export default function HomePage() { redirect("/all-india-exams"); }
