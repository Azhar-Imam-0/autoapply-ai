"use client";
import { useState } from "react";
import { BellRing, CalendarDays, CheckCircle2, Clock3, ExternalLink, Search, MapPinned } from "lucide-react";
import updatesData from "./data/updates.json";

type Notice={exam:string;body:string;category:string;notification:string;lastDate:string;examDate:string;status:string;official:string;eligibility?:string};
const national:Notice[]=[
{exam:"Civil Services Examination",body:"UPSC",category:"UPSC",notification:"13 Jan 2027",lastDate:"02 Feb 2027",examDate:"23 May 2027",status:"Schedule published",official:"https://upsc.gov.in/"},
{exam:"Indian Forest Service",body:"UPSC",category:"UPSC",notification:"13 Jan 2027",lastDate:"02 Feb 2027",examDate:"23 May 2027",status:"Schedule published",official:"https://upsc.gov.in/"},
{exam:"Indian Economic Service / Indian Statistical Service",body:"UPSC",category:"UPSC",notification:"10 Feb 2027",lastDate:"02 Mar 2027",examDate:"18 Jun 2027",status:"Schedule published",official:"https://upsc.gov.in/"},
{exam:"CAPF (Assistant Commandants)",body:"UPSC",category:"Defence",notification:"17 Feb 2027",lastDate:"09 Mar 2027",examDate:"04 Jul 2027",status:"Schedule published",official:"https://upsc.gov.in/"},
{exam:"Combined Medical Services",body:"UPSC",category:"UPSC",notification:"03 Mar 2027",lastDate:"23 Mar 2027",examDate:"18 Jul 2027",status:"Schedule published",official:"https://upsc.gov.in/"},
{exam:"NDA & NA Examination (II)",body:"UPSC",category:"Defence",notification:"12 May 2027",lastDate:"01 Jun 2027",examDate:"19 Sep 2027",status:"Schedule published",official:"https://upsc.gov.in/"},
{exam:"Combined Defence Services (II)",body:"UPSC",category:"Defence",notification:"12 May 2027",lastDate:"01 Jun 2027",examDate:"19 Sep 2027",status:"Schedule published",official:"https://upsc.gov.in/"},
{exam:"SSC CGL / CHSL / MTS / CPO / GD",body:"SSC",category:"SSC",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting calendar",official:"https://ssc.gov.in/"},
{exam:"IBPS PO / CSA / SO",body:"IBPS",category:"Banking",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting calendar",official:"https://www.ibps.in/"},
{exam:"SBI PO / Junior Associate",body:"SBI",category:"Banking",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting calendar",official:"https://sbi.bank.in/web/careers"},
{exam:"RBI Grade B / Assistant",body:"RBI",category:"Banking",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting calendar",official:"https://opportunities.rbi.org.in/"},
{exam:"NABARD Grade B",body:"NABARD",category:"Banking",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting calendar",official:"https://www.nabard.org/"},

{exam:"RRB NTPC / Group D / ALP / JE",body:"Railway Recruitment Boards",category:"Railways",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting calendar",official:"https://www.rrbcdg.gov.in/"},
{exam:"CTET / UGC NET",body:"CBSE / NTA",category:"Teaching",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting calendar",official:"https://nta.ac.in/"},
{exam:"BPSC Combined Competitive Examination",body:"BPSC",category:"State PSC",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting calendar",official:"https://bpsc.bihar.gov.in/"},
];
const jharkhand:Notice[]=[

{exam:"Combined Graduate Level (JGGLCCE)",body:"Jharkhand Staff Selection Commission",category:"JSSC",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting notification",official:"https://jssc.nic.in/"},
{exam:"Matric Level / Intermediate Level recruitments",body:"JSSC",category:"JSSC",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting notification",official:"https://jssc.nic.in/"},
{exam:"Jharkhand Excise Constable",body:"JSSC",category:"Police & Uniformed",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting notification",official:"https://jssc.nic.in/"},
{exam:"Jharkhand Police Constable / Sub-Inspector",body:"Jharkhand Police / JSSC",category:"Police & Uniformed",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting notification",official:"https://www.jhpolice.gov.in/"},
{exam:"Forest Guard / Forest Range Officer",body:"Forest, Environment & Climate Change Department",category:"Forest",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting notification",official:"https://forest.jharkhand.gov.in/"},
{exam:"Trained Graduate Teacher / Post Graduate Teacher",body:"JSSC / School Education Department",category:"Teaching",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting notification",official:"https://jssc.nic.in/"},
{exam:"Jharkhand Teacher Eligibility Test (JTET)",body:"Jharkhand Academic Council",category:"Teaching",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting notification",official:"https://jac.jharkhand.gov.in/"},
{exam:"Assistant Professor / University recruitments",body:"Jharkhand State Universities / JPSC",category:"Teaching",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Check individual notice",official:"https://www.jpsc.gov.in/"},
{exam:"High Court Assistant / Clerk / Stenographer",body:"Jharkhand High Court",category:"Judiciary",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting notification",official:"https://jharkhandhighcourt.nic.in/"},
{exam:"Civil Judge (Junior Division)",body:"JPSC / Jharkhand High Court",category:"Judiciary",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting notification",official:"https://www.jpsc.gov.in/"},
{exam:"Jharkhand Sachivalaya / Secretariat vacancies",body:"JSSC / Government of Jharkhand",category:"Secretariat",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Awaiting notification",official:"https://jssc.nic.in/"},
{exam:"District-level clerk, assistant and other vacancies",body:"Deputy Commissioner offices / District portals",category:"District Jobs",notification:"As notified district-wise",lastDate:"Check notice",examDate:"Check notice",status:"Check district notice",official:"https://www.jharkhand.gov.in/"},
{exam:"Health Department / NHM / Medical & Paramedical recruitment",body:"Department of Health, Medical Education & Family Welfare",category:"Health",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Check official notice",official:"https://jrhms.jharkhand.gov.in/"},
{exam:"Jharkhand Cooperative Bank recruitment",body:"Jharkhand State Cooperative Bank",category:"Banking",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Check official notice",official:"https://jscb.co.in/"},
{exam:"Municipal / Urban Local Body recruitment",body:"Urban Development & Housing Department",category:"Local Bodies",notification:"Not announced",lastDate:"Not announced",examDate:"Not announced",status:"Check official notice",official:"https://udhd.jharkhand.gov.in/"},
{exam:"Jharkhand Public Service / Departmental recruitments",body:"Government of Jharkhand departments",category:"Departmental",notification:"As notified department-wise",lastDate:"Check notice",examDate:"Check notice",status:"Check department notice",official:"https://www.jharkhand.gov.in/"},
];
const portals=[["JPSC","Jharkhand Public Service Commission","https://www.jpsc.gov.in/"],["JSSC","Jharkhand Staff Selection Commission","https://jssc.nic.in/"],["Jharkhand Police","Police recruitment and notices","https://www.jhpolice.gov.in/"],["Jharkhand High Court","Judicial and court staff recruitment","https://jharkhandhighcourt.nic.in/"],["JAC","Jharkhand Academic Council / JTET","https://jac.jharkhand.gov.in/"],["Jharkhand Government","State government department notices","https://www.jharkhand.gov.in/"],["Forest Department","Forest and wildlife recruitment","https://forest.jharkhand.gov.in/"],["Health / JRHMS","Health department and NHM vacancies","https://jrhms.jharkhand.gov.in/"],["Urban Development","Municipal and local-body notices","https://udhd.jharkhand.gov.in/"],["Cooperative Bank","Jharkhand State Cooperative Bank","https://jscb.co.in/"]];
const updates=(updatesData as {updates?:Array<{id:string;body:string;title:string;category:string;publishedAt:string;summary:string;applicationStart:string;applicationEnd:string;examDate:string;eligibility:string;officialUrl:string;applicationUrl:string;status:string}>}).updates||[];
const statusClass=(s:string)=>"epn-status "+(s.toLowerCase().includes("open")||s.toLowerCase().includes("ongoing")?"epn-open":s.toLowerCase().includes("published")||s.toLowerCase().includes("advance intimation")?"epn-scheduled":s.toLowerCase().includes("closed")?"epn-closed":"epn-pending");
const formatDate=(value:string)=>/^\d{4}-\d{2}-\d{2}$/.test(value)?new Date(value+"T12:00:00").toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}):value;
const isOngoing=(n:{status:string;applicationStart?:string;lastDate?:string})=>{
 const s=n.status.toLowerCase();
 if(/recruitment process ongoing|ongoing/.test(s)) return true;
 if(/closed|expired|completed|result declared/.test(s)) return false;
 if(/application open|applications open|accepting applications|registration open/.test(s)) return true;
 const today=new Date().toISOString().slice(0,10);
 const start=n.applicationStart||"";
 const end=n.lastDate||"";
 return /^\d{4}-\d{2}-\d{2}$/.test(start)&&/^\d{4}-\d{2}-\d{2}$/.test(end)&&start<=today&&today<=end;
};
export default function Home(){
 const [region,setRegion]=useState("National");const [query,setQuery]=useState("");const [category,setCategory]=useState("All");const rows=region==="Jharkhand"?jharkhand:national;
 const isJharkhand=(u:{body:string;title:string})=>/jhar|jpsc|jssc|jharkhand/i.test(u.body+" "+u.title);
 const live=updates.filter(u=>region==="Jharkhand"?isJharkhand(u):!isJharkhand(u));
 const cats=["All",...Array.from(new Set([...rows.map(n=>n.category),...live.map(u=>u.category)]))];
 const baseRows=[...rows.map(n=>({...n,applicationStart:""})),...live.map(u=>({exam:u.title,body:u.body,category:u.category,notification:u.publishedAt,lastDate:u.applicationEnd||"Not announced",examDate:u.examDate,status:u.status,official:u.officialUrl,eligibility:u.eligibility,applicationStart:u.applicationStart}))];
 const renderRows=baseRows.filter(n=>(category==="All"||n.category===category)&&(n.exam+" "+n.body+" "+n.eligibility).toLowerCase().includes(query.toLowerCase()));
 const ongoingRows=renderRows.filter(n=>isOngoing(n));
 const upcomingRows=renderRows.filter(n=>!isOngoing(n));
 const renderTable=(list:typeof renderRows)=><div className="epn-table-wrap"><table className="epn-table"><thead><tr><th>Examination / recruitment</th><th>Notification</th><th>Last date</th><th>Exam date</th><th>Status</th><th>Official</th></tr></thead><tbody>{list.map((n,i)=><tr key={n.exam+"-"+i}><td><b>{n.exam}</b><small>{n.body}{n.eligibility?" · "+n.eligibility:""}</small></td><td>{n.notification}</td><td>{formatDate(n.lastDate)}</td><td>{n.examDate}</td><td><span className={statusClass(n.status)}>{n.status}</span></td><td><a href={n.official} target="_blank" rel="noreferrer" aria-label={"Official website for "+n.exam}><ExternalLink size={16}/></a></td></tr>)}</tbody></table>{list.length===0&&<div className="epn-empty">No exams in this section match the selected filters.</div>}</div>;
 return <main className="epn-page">
 <header className="epn-header"><a className="epn-brand" href="/"><span className="epn-mark">G</span><span>GovExam Tracker<small>OFFICIAL RECRUITMENT WATCH</small></span></a><span className="epn-back">India · Jharkhand</span></header>
 <section className="epn-hero"><div><span className="epn-kicker"><BellRing size={14}/> DAILY NOTIFICATION WATCH</span><h1>Government Exam<br/><em>Notification Tracker</em></h1><p>Track recruitment notices, application windows, exam dates and official announcements across India, with a dedicated Jharkhand tracker.</p><div className="epn-hero-note"><CheckCircle2 size={15}/> Confirmed dates are separated from notifications still awaited.</div></div><div className="epn-hero-icon"><CalendarDays size={66}/><span>2027</span></div></section>
 <div className="epn-region-tabs"><button className={region==="National"?"active":""} onClick={()=>{setRegion("National");setCategory("All");setQuery("")}}>All India Exams</button><button className={region==="Jharkhand"?"active":""} onClick={()=>{setRegion("Jharkhand");setCategory("All");setQuery("")}}><MapPinned size={15}/> Jharkhand Exams</button></div>
 <div className="epn-stats"><div><b>{rows.length+live.length}</b><span>Recruitment streams tracked</span></div><div><b>{live.length}</b><span>Verified live updates</span></div><div><b>{rows.filter(n=>n.status.includes("published")).length}</b><span>Published schedules in this list</span></div></div>
 <section className="epn-section"><div className="epn-section-heading"><div><span className="epn-kicker">{region.toUpperCase()} TRACKER</span><h2>{region==="Jharkhand"?"Jharkhand government exams & recruitments":"All India government exams & recruitments"}</h2><p>{region==="Jharkhand"?"Covers JPSC, JSSC, police, teaching, judiciary, forest, health, district and department-level recruitments. A listing is a tracker category, not confirmation that a vacancy is open.":"Central recruitment bodies, banking, insurance, railways, teaching and state-level public service examinations."}</p></div></div>
 <div className="epn-filters"><label className="epn-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search exam, department or recruiting body"/></label><select value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filter category">{cats.map(c=><option key={c}>{c}</option>)}</select></div>
 <div className="epn-status-group"><div className="epn-group-heading"><div><span className="epn-kicker">APPLICATIONS ACCEPTING CANDIDATES</span><h3>Ongoing</h3><p>Only notices with an explicitly open application status or a verified ISO-format application window appear here.</p></div><span className="epn-count">{ongoingRows.length} listed</span></div>{renderTable(ongoingRows)}</div><div className="epn-status-group"><div className="epn-group-heading"><div><span className="epn-kicker">UPCOMING & AWAITED</span><h3>Upcoming</h3><p>Scheduled examinations, announced recruitment, and recruitment streams awaiting an official notification.</p></div><span className="epn-count">{upcomingRows.length} listed</span></div>{renderTable(upcomingRows)}</div>
 <p className="epn-disclaimer"><Clock3 size={14}/> “Awaiting notification” does not mean recruitment is confirmed. Verify vacancies, eligibility, reservation, dates and application details in the original official notice.</p>
 </section>
 {region==="Jharkhand"&&<section className="epn-section epn-portals-section"><div className="epn-section-heading"><div><span className="epn-kicker">OFFICIAL SOURCES</span><h2>Jharkhand recruitment portals</h2><p>Check the recruiting authority's original notice, not unofficial summaries.</p></div></div><div className="epn-portal-grid">{portals.map(([name,desc,url])=><a className="epn-portal" href={url} target="_blank" rel="noreferrer" key={name}><span><b>{name}</b><small>{desc}</small></span><ExternalLink size={16}/></a>)}</div></section>}
 <footer className="epn-footer"><span>GovExam Tracker · National + Jharkhand</span><span>Tracker categories are not vacancy announcements. Last monitor date: {(updatesData as {lastChecked?:string}).lastChecked||"Not checked yet"} · Verify every notice on its official portal.</span></footer>
 </main>;
}
