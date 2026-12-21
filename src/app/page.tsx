"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { Activity, BriefcaseBusiness, CalendarClock, CheckCircle2, Filter, Globe2, MapPin, Search, ShieldCheck, Sparkles } from "lucide-react";

type Job = { id:number; title:string; company:string; location:string; mode:string; posted:string|null; source:string; tags:string[]; eligibility:"India eligible"|"Needs verification"; status:"New"|"Saved"|"Preparing"|"Applied" };
const demoJobs:Job[] = [
{id:1,title:"Performance Marketing Manager",company:"Northstar Commerce",location:"Bengaluru, India",mode:"Hybrid",posted:"2026-12-20",source:"Company careers",tags:["Google Ads","Meta Ads","E-commerce"],eligibility:"India eligible",status:"New"},
{id:2,title:"Paid Media Specialist",company:"BrightScale",location:"Remote · India",mode:"Remote",posted:"2026-12-19",source:"Company careers",tags:["PPC","Paid Social","ROAS"],eligibility:"India eligible",status:"Saved"},
{id:3,title:"Growth Marketing Associate",company:"Mosaic Labs",location:"Mumbai, India",mode:"On-site",posted:"2026-12-18",source:"Job feed",tags:["Growth","Acquisition","Analytics"],eligibility:"India eligible",status:"New"},
{id:4,title:"Digital Marketing Manager",company:"Orbit Ventures",location:"Remote · Global",mode:"Remote",posted:null,source:"Employer page",tags:["Digital","Campaigns","CRO"],eligibility:"Needs verification",status:"New"}
];
const navItems=["Overview","Job discovery","Applications","Profile & resume","Settings"];
export default function Home(){
 const router = useRouter();
 const [authChecked, setAuthChecked] = useState(false);
 const [userEmail, setUserEmail] = useState("");
 const [displayName, setDisplayName] = useState("Candidate");
 const [active,setActive]=useState("Overview"),[query,setQuery]=useState(""),[statusFilter,setStatusFilter]=useState("All");

 useEffect(() => {
   let active = true;
   const supabase = createSupabaseBrowserClient();
   if (!supabase) {
     router.replace("/login");
     return () => { active = false; };
   }
   supabase.auth.getUser().then(({ data, error }) => {
     if (!active) return;
     if (error || !data.user) {
       router.replace("/login");
       return;
     }
     const user = data.user;
     const name = user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split("@")[0] || "Candidate";
     setDisplayName(name);
     setUserEmail(user.email || "");
     setAuthChecked(true);
   });
   return () => { active = false; };
 }, [router]);

 async function handleSignOut() {
   const supabase = createSupabaseBrowserClient();
   if (supabase) await supabase.auth.signOut();
   router.replace("/login");
   router.refresh();
 }

 const jobs=useMemo(()=>demoJobs.filter(j=>statusFilter==="All"||j.status===statusFilter).filter(j=>(j.title+j.company+j.tags.join(" ")).toLowerCase().includes(query.toLowerCase())).sort((a,b)=>(b.posted??"").localeCompare(a.posted??"")),[query,statusFilter]);
 if (!authChecked) {
   return <main className="auth-shell"><section className="auth-card"><strong className="auth-brand">✦ AutoApply AI</strong><h1>Checking your secure session…</h1><p>Please wait while we verify your sign-in.</p></section></main>;
 }
 return <main className="shell"><aside className="sidebar"><div className="brand"><div className="brand-mark"><Sparkles size={19}/></div><div><strong>AutoApply AI</strong><span>Career workspace</span></div></div><div className="nav-label">WORKSPACE</div><nav>{navItems.map((item,i)=><button key={item} onClick={()=>setActive(item)} className={active===item?"nav-item active":"nav-item"}><span className="nav-icon">{[<Activity size={17}/>,<Search size={17}/>,<BriefcaseBusiness size={17}/>,<ShieldCheck size={17}/>,<Filter size={17}/>][i]}</span>{item}</button>)}</nav><div className="sidebar-bottom"><div className="secure"><ShieldCheck size={17}/><div><b>Safety first</b><span>No fabricated answers or unapproved attestations.</span></div></div><div className="profile-chip"><div className="avatar">AI</div><div><b>{displayName}</b><span>{userEmail || "Candidate profile"}</span></div></div></div></aside>
 <section className="main-area"><header className="topbar"><div><span className="eyebrow">CAREER COMMAND CENTER</span><h1>{active}</h1></div><div className="top-actions"><span className="system-status">{userEmail}</span><button type="button" className="outline-btn" onClick={handleSignOut}>Sign out</button><div className="avatar">{displayName.slice(0,2).toUpperCase()}</div></div></header><div className="content">
 <section className="welcome"><div><div className="welcome-kicker"><Sparkles size={14}/> YOUR NEXT OPPORTUNITY STARTS HERE</div><h2>Make your next move<br/><em>count.</em></h2><p>Find relevant roles, organize applications, and keep every submission accurate.</p></div><div className="welcome-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-core"><BriefcaseBusiness size={34}/></div><span className="float-tag tag-a">✦ Better matches</span><span className="float-tag tag-b">↗ Career momentum</span></div></section>
 <div className="section-heading"><div><span className="eyebrow">YOUR PIPELINE</span><h3>At a glance</h3></div><span className="muted">Demo data · Connect Supabase to go live</span></div><div className="stats-grid"><Stat icon={<Search size={18}/>} label="Relevant jobs" value="24" note="Across target role families"/><Stat icon={<BriefcaseBusiness size={18}/>} label="Saved roles" value="08" note="Ready for review"/><Stat icon={<CalendarClock size={18}/>} label="Applications" value="03" note="Tracked in your pipeline"/><Stat icon={<CheckCircle2 size={18}/>} label="Profile readiness" value="72%" note="Complete key candidate details"/></div>
 <div className="jobs-header"><div><span className="eyebrow">FRESH OPPORTUNITIES</span><h3>Latest matching jobs</h3><p>Verified posting dates appear first. Undated listings stay separate.</p></div><button className="outline-btn" onClick={()=>setActive("Job discovery")}>View all jobs <span>→</span></button></div><div className="toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search roles, companies or skills..."/></div><select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}><option>All</option><option>New</option><option>Saved</option><option>Preparing</option><option>Applied</option></select></div>
 <div className="job-list">{jobs.map(job=><article className="job-card" key={job.id}><div className="company-logo">{job.company.slice(0,1)}</div><div className="job-info"><div className="job-title-row"><h4>{job.title}</h4><span className={job.eligibility==="India eligible"?"eligibility good":"eligibility warn"}>{job.eligibility}</span></div><div className="company-line">{job.company}<span>·</span><MapPin size={13}/>{job.location}<span>·</span>{job.mode}</div><div className="tags">{job.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div><div className="job-meta"><b>{job.posted?new Date(job.posted+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short"}):"Date unverified"}</b><span>{job.source}</span><span className="status">{job.status}</span></div></article>)}</div>
 <div className="notice"><ShieldCheck size={18}/><div><b>Applications stay truthful and controlled.</b><span>AutoApply AI will not invent candidate details, bypass CAPTCHA, or accept legal declarations without verified answers and authorization.</span></div></div><footer><span>© 2026 AutoApply AI</span><span><Globe2 size={13}/> Built for a global job search, starting from India</span></footer></div></section></main>;
}
function Stat({icon,label,value,note}:{icon:React.ReactNode;label:string;value:string;note:string}){return <div className="stat-card"><div className="stat-top"><span>{label}</span><i>{icon}</i></div><strong>{value}</strong><small>{note}</small></div>}
