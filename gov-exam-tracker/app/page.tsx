"use client";

import Link from "next/link";
import { redirect } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { BellRing, CalendarDays, CheckCircle2, Clock3, ExternalLink, FileText, Search, RefreshCw, FolderOpen } from "lucide-react";
import updateFeed from "../data/updates.json";
import sourceMonitorFeed from "../data/source-monitor.json";

type Update = { id: string; body: string; title: string; category: string; publishedAt: string; summary: string; applicationStart: string; applicationEnd: string; examDate: string; eligibility: string; officialUrl: string; applicationUrl: string; status: string };
const verifiedUpdates = updateFeed.updates as Update[];
type SourceLead = { id: string; source: string; title: string; url: string; detectedAt: string; reviewStatus: string };
type SourceStatus = { name: string; url: string; status: string; matchingLinks?: number; newLinks?: number; error?: string };
const sourceMonitor = sourceMonitorFeed as { lastChecked: string | null; note: string; firstRunBaseline: boolean; sources: SourceStatus[]; alerts: SourceLead[] };
type Notice = { exam: string; body: string; category: string; notification: string; lastDate: string; examDate: string; status: "Schedule published" | "Applications open" | "Applications closed" | "Awaiting calendar"; official: string; detail?: string };

const notices: Notice[] = [
  { exam: "Civil Services Examination (Prelims)", body: "UPSC", category: "UPSC", notification: "13 Jan 2027", lastDate: "02 Feb 2027", examDate: "23 May 2027", status: "Schedule published", official: "https://upsc.gov.in/" },
  { exam: "Indian Forest Service (Prelims)", body: "UPSC", category: "UPSC", notification: "13 Jan 2027", lastDate: "02 Feb 2027", examDate: "23 May 2027", status: "Schedule published", official: "https://upsc.gov.in/" },
  { exam: "Indian Economic Service / Indian Statistical Service", body: "UPSC", category: "UPSC", notification: "10 Feb 2027", lastDate: "02 Mar 2027", examDate: "18 Jun 2027", status: "Schedule published", official: "https://upsc.gov.in/" },
  { exam: "Central Armed Police Forces (ACs)", body: "UPSC", category: "Defence", notification: "17 Feb 2027", lastDate: "09 Mar 2027", examDate: "04 Jul 2027", status: "Schedule published", official: "https://upsc.gov.in/" },
  { exam: "Combined Medical Services", body: "UPSC", category: "UPSC", notification: "03 Mar 2027", lastDate: "23 Mar 2027", examDate: "18 Jul 2027", status: "Schedule published", official: "https://upsc.gov.in/" },
  { exam: "NDA & NA Examination (II)", body: "UPSC", category: "Defence", notification: "12 May 2027", lastDate: "01 Jun 2027", examDate: "19 Sep 2027", status: "Schedule published", official: "https://upsc.gov.in/" },
  { exam: "Combined Defence Services (II)", body: "UPSC", category: "Defence", notification: "12 May 2027", lastDate: "01 Jun 2027", examDate: "19 Sep 2027", status: "Schedule published", official: "https://upsc.gov.in/" },
  { exam: "S.O. / Steno (GD-B/GD-I) LDCE — departmental eligibility", body: "UPSC", category: "UPSC", notification: "15 Sep 2027", lastDate: "05 Oct 2027", examDate: "18 Dec 2027", status: "Schedule published", official: "https://upsc.gov.in/" },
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
  { exam: "SEBI Grade A", body: "SEBI", category: "Banking", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://www.sebi.gov.in/" },
  { exam: "LIC AAO / ADO / Assistant", body: "Life Insurance Corporation", category: "Insurance", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://licindia.in/" },
  { exam: "NIACL AO / Assistant", body: "New India Assurance", category: "Insurance", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://www.newindia.co.in/" },
  { exam: "RRB NTPC / Group D / ALP / JE", body: "Railway Recruitment Boards", category: "Railways", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://www.rrbcdg.gov.in/" },
  { exam: "CTET / UGC NET", body: "CBSE / NTA", category: "Teaching", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://ctet.nic.in/" },
  { exam: "BPSC Combined Competitive Examination", body: "Bihar Public Service Commission", category: "State PSC", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://bpsc.bihar.gov.in/" },
  { exam: "JPSC Combined Civil Services", body: "Jharkhand Public Service Commission", category: "State PSC", notification: "Not announced", lastDate: "Not announced", examDate: "Not announced", status: "Awaiting calendar", official: "https://www.jpsc.gov.in/" },
];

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
  ["BPSC", "Bihar Public Service Commission", "https://bpsc.bihar.gov.in/"],
  ["JPSC", "Jharkhand Public Service Commission", "https://www.jpsc.gov.in/"],
  ["UPSC Apply", "UPSC online application portal", "https://upsconline.nic.in/"],
];

const categories = ["All", "UPSC", "SSC", "Banking", "Railways", "Insurance", "Defence", "Teaching", "State PSC"];
const statusClass = (status: string) => status === "Applications open" ? "epn-status epn-open" : status === "Schedule published" ? "epn-status epn-scheduled" : status === "Applications closed" ? "epn-status epn-closed" : "epn-status epn-pending";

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

  const markAllNotificationsRead = () => {
    const allIds = verifiedUpdates.map((item) => item.id);
    setSeenNotificationIds(allIds);
    try { window.localStorage.setItem(NOTIFICATION_SEEN_KEY, JSON.stringify(allIds)); } catch {}
  };

  const filtered = useMemo(() => notices.filter((n) => (category === "All" || n.category === category) && (status === "All" || n.status === status) && (n.exam + " " + n.body).toLowerCase().includes(query.toLowerCase())), [category, status, query]);
  const announced = notices.filter((n) => n.status !== "Awaiting calendar").length;
  return <main className="epn-page">
    <header className="epn-header"><div className="epn-brand"><span className="epn-mark">G</span><span>GovExam Tracker<small>OFFICIAL NOTIFICATION WATCH</small></span></div><div className="epn-header-actions"><span className="epn-header-date">India · Updated {updateFeed.lastChecked}</span><div className="epn-notification-wrap"><button type="button" className="epn-notification-bell" aria-label={unreadUpdates.length ? `${unreadUpdates.length} unread notifications` : "Notifications"} aria-expanded={notificationOpen} onClick={() => setNotificationOpen((open) => !open)}><BellRing size={19}/>{unreadUpdates.length > 0 && <span className="epn-notification-count">{unreadUpdates.length > 99 ? "99+" : unreadUpdates.length}</span>}</button>{notificationOpen && <div className="epn-notification-panel"><div className="epn-notification-panel-head"><div><b>Notifications</b><small>{unreadUpdates.length ? `${unreadUpdates.length} new update${unreadUpdates.length === 1 ? "" : "s"}` : "You are all caught up"}</small></div><button type="button" onClick={markAllNotificationsRead} disabled={unreadUpdates.length === 0}>Mark all as read</button></div>{verifiedUpdates.length === 0 ? <p className="epn-notification-empty">No recruitment updates yet.</p> : <div className="epn-notification-items">{verifiedUpdates.slice(0, 6).map((item) => <a href={item.officialUrl} target="_blank" rel="noreferrer" key={item.id} className={unreadUpdates.some((unread) => unread.id === item.id) ? "epn-notification-item epn-notification-unread" : "epn-notification-item"} onClick={() => { if (!seenNotificationIds?.includes(item.id)) { const next = [...(seenNotificationIds ?? []), item.id]; setSeenNotificationIds(next); try { window.localStorage.setItem(NOTIFICATION_SEEN_KEY, JSON.stringify(next)); } catch {} } }}><span className="epn-notification-dot"/><span><b>{item.title}</b><small>{item.body} · {item.publishedAt}</small></span></a>)}</div>}</div>}</div></div></header>
    <section className="epn-hero"><div><span className="epn-kicker"><BellRing size={14}/> 2027 EXAM WATCH</span><h1>Government Exam<br/><em>Notification Tracker</em></h1><p>One place to track recruitment notices, application windows and exam dates. Dates are shown only when published by the recruiting authority.</p><div className="epn-hero-note"><CheckCircle2 size={15}/> Officially published dates are separated from schedules still awaited.</div></div><div className="epn-hero-icon"><CalendarDays size={66}/><span>2027</span></div></section>
    <div className="epn-stats"><div><b>{notices.length}</b><span>Exams tracked</span></div><div><b>{announced}</b><span>With official schedule dates</span></div><div><b>{notices.length-announced}</b><span>Awaiting 2027 calendar</span></div></div>
    <nav className="epn-folder-nav" aria-label="Exam tracker folders">
      <a className={activePage === "all-india" ? "epn-folder-active" : ""} href="/all-india-exams"><FolderOpen size={16}/> All India Govt Exams</a>
      <a className={activePage === "jharkhand" ? "epn-folder-active" : ""} href="/jharkhand-exams"><FolderOpen size={16}/> Jharkhand Exams</a>
      <a className={activePage === "eligibility" ? "epn-folder-active" : ""} href="/eligibility"><FolderOpen size={16}/> Eligibility</a>
      <a href="/api/refresh" target="_blank" rel="noreferrer" className="epn-refresh-button"><RefreshCw size={15}/> Run refresh agent</a>
    </nav>
    {activePage === "all-india" && <section className="epn-section" id="all-india-exams">
      <div className="epn-section-heading"><div><span className="epn-kicker">NATIONAL EXAM TRACKER</span><h2>All India Government Exams</h2><p>Central government, banking, insurance, regulatory, railway, defence and national recruitment examinations. State-specific recruitments are listed separately below.</p></div><a className="epn-calendar-source" href="https://upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf" target="_blank" rel="noreferrer"><FileText size={15}/> UPSC 2027 Calendar <ExternalLink size={13}/></a></div>
      <div className="epn-filters"><label className="epn-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search exam or recruiting body"/></label><select value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filter category">{categories.map(c=><option key={c}>{c}</option>)}</select><select value={status} onChange={e=>setStatus(e.target.value)} aria-label="Filter status">{["All","Applications open","Schedule published","Applications closed","Awaiting calendar"].map(s=><option key={s}>{s}</option>)}</select></div>
      <p className="epn-disclaimer"><Clock3 size={14}/> Filters below also apply to the Jharkhand exam list. “Awaiting calendar” means no official date is being claimed.</p>
      <div className="epn-table-wrap"><table className="epn-table"><thead><tr><th>Examination</th><th>Notification</th><th>Last date</th><th>Exam date</th><th>Status</th><th>Official</th></tr></thead><tbody>{notices.filter(n=>n.category!=="State PSC").filter(n=>(category==="All"||n.category===category)&&(status==="All"||n.status===status)&&(n.exam+" "+n.body).toLowerCase().includes(query.toLowerCase())).map(n=><tr key={n.exam}><td><b>{n.exam}</b><small>{n.body}</small></td><td>{n.notification}</td><td>{n.lastDate}</td><td>{n.examDate}</td><td><span className={statusClass(n.status)}>{n.status}</span></td><td><a href={n.official} target="_blank" rel="noreferrer" aria-label={"Official website for "+n.exam}><ExternalLink size={16}/></a></td></tr>)}</tbody></table></div>
    </section>}
    {activePage === "jharkhand" && <section className="epn-section" id="jharkhand-exams">
      <div className="epn-section-heading"><div><span className="epn-kicker">STATE RECRUITMENT TRACKER</span><h2>Jharkhand Government Exams</h2><p>JPSC, JSSC and Jharkhand department recruitments. Entries marked “Awaiting calendar” are exam streams to monitor, not claims that a notification is currently open.</p></div><a className="epn-calendar-source" href="https://www.jssc.nic.in/" target="_blank" rel="noreferrer"><FileText size={15}/> JSSC official portal <ExternalLink size={13}/></a></div>
      <div className="epn-table-wrap"><table className="epn-table"><thead><tr><th>Examination / recruitment</th><th>Notification</th><th>Last date</th><th>Exam date</th><th>Status</th><th>Official</th></tr></thead><tbody>
        {[
          ...notices.filter(n=>n.category==="State PSC"&&n.body.includes("Jharkhand")),
          {exam:"JSSC Combined Graduate Level (JGGLCCE)",body:"Jharkhand Staff Selection Commission",category:"State PSC",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting calendar",official:"https://www.jssc.nic.in/"},
          {exam:"JSSC Intermediate Level recruitment",body:"Jharkhand Staff Selection Commission",category:"State PSC",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting calendar",official:"https://www.jssc.nic.in/"},
          {exam:"Jharkhand Police Constable recruitment",body:"Jharkhand Police / JSSC",category:"State PSC",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting calendar",official:"https://www.jssc.nic.in/"},
          {exam:"Jharkhand Excise Constable recruitment",body:"Jharkhand Staff Selection Commission",category:"State PSC",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting calendar",official:"https://www.jssc.nic.in/"},
          {exam:"Jharkhand Forest Guard recruitment",body:"Jharkhand Staff Selection Commission / Forest Department",category:"State PSC",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting calendar",official:"https://www.jssc.nic.in/"},
          {exam:"Jharkhand Graduate Trained Teacher recruitment",body:"Jharkhand Staff Selection Commission",category:"State PSC",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting calendar",official:"https://www.jssc.nic.in/"},
          {exam:"Jharkhand PGT Teacher recruitment",body:"Jharkhand Staff Selection Commission",category:"State PSC",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting calendar",official:"https://www.jssc.nic.in/"}
        ].filter(n=>(category==="All"||category==="State PSC")&&(status==="All"||n.status===status)&&(n.exam+" "+n.body).toLowerCase().includes(query.toLowerCase())).map(n=><tr key={n.exam}><td><b>{n.exam}</b><small>{n.body}</small></td><td>{n.notification}</td><td>{n.lastDate}</td><td>{n.examDate}</td><td><span className={statusClass(n.status)}>{n.status}</span></td><td><a href={n.official} target="_blank" rel="noreferrer" aria-label={"Official website for "+n.exam}><ExternalLink size={16}/></a></td></tr>)}
      </tbody></table></div>
      <p className="epn-disclaimer"><Clock3 size={14}/> Jharkhand vacancies, domicile/reservation rules, local-language requirements and dates must be confirmed from the relevant JPSC/JSSC department notification. This directory does not imply an active application window.</p>
    </section>}
    {activePage === "eligibility" && <section id="personal-eligibility" className="epn-section epn-eligible-section">
      <div className="epn-section-heading"><div><span className="epn-kicker">PERSONAL ELIGIBILITY CHECK</span><h2>Exams You Are Eligible For</h2><p>Profile: DOB 12 January 1999 · OBC (Non-Creamy Layer) · B.F.Tech, Apparel Production & Fashion Management, NIFT Kolkata · 77%.</p></div><span className="epn-eligible-count">Age + education matched</span></div>
      <section className="epn-open-apps" aria-labelledby="epn-open-apps-title">
        <div className="epn-open-apps-heading"><div><span className="epn-kicker">ACTION REQUIRED · LIVE APPLICATION WINDOWS</span><h3 id="epn-open-apps-title">Applications open for you right now</h3><p>These are active forms checked on 29 December 2026. The eligibility notes use your recorded DOB, degree and marks. Read the conditions before submitting.</p></div><span className="epn-open-apps-count">3 open applications</span></div>
        <div className="epn-open-apps-list">
          <article className="epn-open-app-card">
            <div className="epn-open-app-top"><span className="epn-open-app-status">OPEN · APPLY NOW</span><span className="epn-open-app-deadline">Closes 31 Dec 2026 · Fee by 30 Dec</span></div>
            <h4>BPSC Assistant Education Development Officer (AEDO) · Advt. 16/2026</h4>
            <p><b>935 vacancies</b> · Bihar Education Department · Pay Level 5</p>
            <p className="epn-open-app-match"><b>Your match:</b> Eligible on age and education checks. Your B.F.Tech graduation meets the any-discipline graduate requirement; 77% is above any stated threshold (the notice requires graduation, without a minimum percentage). Your age is below the unreserved male upper limit, so no Bihar OBC relaxation is needed.</p>
            <p className="epn-open-app-condition"><b>Important:</b> This is a Bihar state post. Do not claim Jharkhand OBC reservation in Bihar unless you independently meet Bihar's applicable category rules. Confirm Indian citizenship and the notification's age reference dates (minimum age 01.08.2026; maximum-age clause states 01.08.2025). Fee payment closes 30 December, one day before form submission.</p>
            <div className="epn-open-app-actions"><a href="https://bpsconline.bihar.gov.in/candidate/login" target="_blank" rel="noreferrer">Apply online <ExternalLink size={13}/></a><a href="https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/AEDO-Advt-No.-16-2026_BPSC-20261126-d39c5b.pdf" target="_blank" rel="noreferrer">Official notification <FileText size={13}/></a></div>
          </article>
          <article className="epn-open-app-card">
            <div className="epn-open-app-top"><span className="epn-open-app-status">OPEN · APPLY NOW</span><span className="epn-open-app-deadline">Closes 11 Jan 2027</span></div>
            <h4>NABARD Assistant Manager Grade A · RDBS General</h4>
            <p><b>158 total vacancies across streams</b> · All India · Phase I: 1 Feb 2027</p>
            <p className="epn-open-app-match"><b>Your match:</b> Strong match for RDBS General. The stream accepts a bachelor's degree in any subject with 60% marks; your B.F.Tech and 77% meet this academic threshold. The age band is 21–30 years as on 01.12.2026; your DOB (12.01.1999) is within it.</p>
            <p className="epn-open-app-condition"><b>Important:</b> Apply specifically for RDBS General, not specialist streams. Confirm that NIFT Kolkata degree documentation satisfies NABARD's recognised-institution wording, Indian nationality and the OBC-NCL certificate conditions if claiming OBC benefits.</p>
            <div className="epn-open-app-actions"><a href="https://ibpsreg.ibps.in/nabrdamdec26/" target="_blank" rel="noreferrer">Apply online <ExternalLink size={13}/></a><a href="https://www.nabard.org/auth/writereaddata/CareerNotices/2144954755Final%20Advertisement%20Grade%20A%20-%202026.pdf" target="_blank" rel="noreferrer">Official notification <FileText size={13}/></a></div>
          </article>
          <article className="epn-open-app-card">
            <div className="epn-open-app-top"><span className="epn-open-app-status">OPEN · APPLY NOW</span><span className="epn-open-app-deadline">Closes 14 Jan 2027</span></div>
            <h4>UIIC Assistant Recruitment 2026</h4>
            <p><b>400 vacancies</b> · State/UT-wise recruitment · Tier I: 20 Feb 2027</p>
            <p className="epn-open-app-match"><b>Your match:</b> Age and education match. Any recognised bachelor's degree is accepted and your DOB (12.01.1999) is within the 21–30 age band on 30.11.2026. OBC-NCL candidates get 3 years' upper-age relaxation, though you do not need it for the basic age test.</p>
            <p className="epn-open-app-condition"><b>Important:</b> You must choose only one State/UT and read, write and speak its prescribed regional language. Delhi is a possible Hindi-language option (6 vacancies: 2 UR, 3 OBC, 1 EWS); OBC reservation requires valid Central OBC-NCL eligibility. Do not choose Karnataka unless you meet the Kannada language requirement. Confirm your selected state's vacancy and language before applying.</p>
            <div className="epn-open-app-actions"><a href="https://uiic.co.in/" target="_blank" rel="noreferrer">Open UIIC recruitment / apply page <ExternalLink size={13}/></a><a href="https://uiic.co.in/web/sites/default/files/Recruitment_UiiC/Uiic-assistant-notification-2026.pdf" target="_blank" rel="noreferrer">Official notification <FileText size={13}/></a></div>
          </article>
        </div>
        <div className="epn-open-app-note"><b>Jharkhand:</b> I checked the current JPSC recruitment listings and latest application notices. I did not find a fresh generalist application window currently open for your B.F.Tech profile. The JPSC Combined Civil Services 2025 application window has closed; current listed items are later-stage recruitment activity or specialist posts. This section will show Jharkhand forms here when an active, relevant window is officially confirmed.</div>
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
      <div className="epn-section-heading"><div><span className="epn-kicker">AUTOMATED OFFICIAL-SOURCE MONITOR</span><h2>New links detected by the agent</h2><p>Checks official recruitment portals twice daily. New links are leads for review, not confirmed notifications. Last check: {sourceMonitor.lastChecked || "First run pending"}.</p></div></div>
      <div className="epn-hero-note"><CheckCircle2 size={15}/> {sourceMonitor.note} <span> · {sourceMonitor.sources.filter(s=>s.status==="checked").length}/{sourceMonitor.sources.length} sources checked successfully</span></div>
      {sourceMonitor.alerts.length === 0 ? <p className="epn-disclaimer">{sourceMonitor.firstRunBaseline ? "The agent will establish its first baseline on its initial run. New links found on later runs will appear here." : "No new matching links have been detected since the last baseline."}</p> : <div className="epn-updates-list">{sourceMonitor.alerts.map(item=><article className="epn-update-card" key={item.id}>
        <div className="epn-update-top"><span className="epn-update-body">{item.source}</span><span className="epn-update-status">Needs verification</span><time>{item.detectedAt}</time></div>
        <h3>{item.title}</h3><p>New matching link detected on the official {item.source} portal. Open it and verify the original notice, dates and eligibility before relying on it.</p>
        <div className="epn-update-links"><a href={item.url} target="_blank" rel="noreferrer">Open detected official link <ExternalLink size={13}/></a></div>
      </article>)}</div>}
      <div className="epn-portal-grid">{sourceMonitor.sources.map(source=><div className="epn-portal" key={source.name}><span><b>{source.name}</b><small>{source.status === "checked" ? `${source.matchingLinks ?? 0} matching links · ${source.newLinks ?? 0} new` : `Check failed: ${source.error || "Unknown error"}`}</small></span><a href={source.url} target="_blank" rel="noreferrer" aria-label={`Open ${source.name} official portal`}><ExternalLink size={16}/></a></div>)}</div>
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
