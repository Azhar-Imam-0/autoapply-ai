"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BellRing, CalendarDays, CheckCircle2, Clock3, ExternalLink, FileText, Search } from "lucide-react";
import updateFeed from "../data/updates.json";

type Update = { id: string; body: string; title: string; category: string; publishedAt: string; summary: string; applicationStart: string; applicationEnd: string; examDate: string; eligibility: string; officialUrl: string; applicationUrl: string; status: string };
const verifiedUpdates = updateFeed.updates as Update[];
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
const statusClass = (status: Notice["status"]) => status === "Applications open" ? "epn-status epn-open" : status === "Schedule published" ? "epn-status epn-scheduled" : status === "Applications closed" ? "epn-status epn-closed" : "epn-status epn-pending";

export default function GovernmentNotificationsPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const filtered = useMemo(() => notices.filter((n) => (category === "All" || n.category === category) && (status === "All" || n.status === status) && (n.exam + " " + n.body).toLowerCase().includes(query.toLowerCase())), [category, status, query]);
  const announced = notices.filter((n) => n.status !== "Awaiting calendar").length;
  return <main className="epn-page">
    <header className="epn-header"><div className="epn-brand"><span className="epn-mark">G</span><span>GovExam Tracker<small>OFFICIAL NOTIFICATION WATCH</small></span></div><span className="epn-header-date">India · Updated {updateFeed.lastChecked}</span></header>
    <section className="epn-hero"><div><span className="epn-kicker"><BellRing size={14}/> 2027 EXAM WATCH</span><h1>Government Exam<br/><em>Notification Tracker</em></h1><p>One place to track recruitment notices, application windows and exam dates. Dates are shown only when published by the recruiting authority.</p><div className="epn-hero-note"><CheckCircle2 size={15}/> Officially published dates are separated from schedules still awaited.</div></div><div className="epn-hero-icon"><CalendarDays size={66}/><span>2027</span></div></section>
    <div className="epn-stats"><div><b>{notices.length}</b><span>Exams tracked</span></div><div><b>{announced}</b><span>With official schedule dates</span></div><div><b>{notices.length-announced}</b><span>Awaiting 2027 calendar</span></div></div>
    <section className="epn-section"><div className="epn-section-heading"><div><span className="epn-kicker">LIVE TRACKER</span><h2>2027 notifications & exam dates</h2><p>UPSC dates are taken from its 2027 annual programme. Other bodies remain marked “Awaiting calendar” until their official 2027 schedule is available.</p></div><a className="epn-calendar-source" href="https://upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf" target="_blank" rel="noreferrer"><FileText size={15}/> UPSC 2027 Calendar <ExternalLink size={13}/></a></div>
      <div className="epn-filters"><label className="epn-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search exam or recruiting body"/></label><select value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filter category">{categories.map(c=><option key={c}>{c}</option>)}</select><select value={status} onChange={e=>setStatus(e.target.value)} aria-label="Filter status">{["All","Applications open","Schedule published","Applications closed","Awaiting calendar"].map(s=><option key={s}>{s}</option>)}</select></div>
      <div className="epn-table-wrap"><table className="epn-table"><thead><tr><th>Examination</th><th>Notification</th><th>Last date</th><th>Exam date</th><th>Status</th><th>Official</th></tr></thead><tbody>{filtered.map(n=><tr key={n.exam}><td><b>{n.exam}</b><small>{n.body}</small></td><td>{n.notification}</td><td>{n.lastDate}</td><td>{n.examDate}</td><td><span className={statusClass(n.status)}>{n.status}</span></td><td><a href={n.official} target="_blank" rel="noreferrer" aria-label={"Official website for "+n.exam}><ExternalLink size={16}/></a></td></tr>)}</tbody></table>{filtered.length===0&&<div className="epn-empty">No exams match these filters.</div>}</div>
      <p className="epn-disclaimer"><Clock3 size={14}/> “Awaiting calendar” means no 2027 date is being claimed here. Always confirm eligibility, vacancies, fee and application dates in the latest official notification.</p>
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
  </main>;
}
