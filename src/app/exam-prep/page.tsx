"use client";

import Link from "next/link";
import { useState } from "react";
import { BookOpen, ChevronRight, ExternalLink, GraduationCap, Landmark, ShieldCheck } from "lucide-react";
import { EXAMS, videosForHome } from "@/lib/exampath-content";

function VideoEmbed({ id, title }: { id: string; title: string }) {
  return <div className="ep-video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`} title={title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>;
}

export default function ExamPreparationHome() {
  const [filter, setFilter] = useState("all");
  const videos = videosForHome().filter((video) => filter === "all" || video.examSlugs.some((slug) => slug.startsWith(filter)));
  return <main className="ep-home">
    <header className="ep-home-top"><Link href="/exam-prep" className="ep-library-brand"><span className="ep-mark">E</span><span>ExamPath<small>FREE EXAM LIBRARY</small></span></Link><Link href="/exam-prep/notifications" className="ep-official-link">2027 Exam Tracker <ExternalLink size={13}/></Link><details className="ep-home-official-menu"><summary className="ep-official-link">Official exam sources <ExternalLink size={13}/></summary><div className="ep-home-official-options" role="menu" aria-label="Choose official exam website"><a role="menuitem" href="https://www.rbi.org.in/" target="_blank" rel="noreferrer">Reserve Bank of India (RBI) <ExternalLink size={13}/></a><a role="menuitem" href="https://www.nabard.org/" target="_blank" rel="noreferrer">National Bank for Agriculture and Rural Development (NABARD) <ExternalLink size={13}/></a><a role="menuitem" href="https://www.sebi.gov.in/" target="_blank" rel="noreferrer">Securities and Exchange Board of India (SEBI) <ExternalLink size={13}/></a></div></details></header>
    <section className="ep-home-hero"><div><span className="ep-eyebrow"><ShieldCheck size={13}/> FREE STUDY LIBRARY</span><h1>Choose your exam.<br/><em>Study one topic at a time.</em></h1><p>Everything is arranged in simple folders — syllabus, subjects, topics, notes and videos. No crowded dashboard.</p></div><div className="ep-hero-symbol"><GraduationCap size={52}/></div></section>
    <section className="ep-eligibility-section" aria-labelledby="eligible-exams-title">
      <div className="ep-section-title"><div><span className="ep-eyebrow">BASED ON YOUR PROFILE</span><h2 id="eligible-exams-title">Exams matching your graduation</h2><p>Profile used: B.F.Tech in Apparel &amp; Fashion Management, NIFT Kolkata (2022) · 77% graduation marks.</p></div><span className="ep-profile-match">4 academic matches</span></div>
      <div className="ep-eligibility-grid">
        {[
          {name:"RBI Grade B — General",threshold:"60% graduation",detail:"Any discipline / recognised equivalent technical or professional qualification. Your 77% is above the stated threshold.",url:"https://www.rbi.org.in/Scripts/bs_viewcontent.aspx?Id=4997"},
          {name:"RBI Grade A — General",threshold:"55% graduation",detail:"Graduation in any discipline or recognised equivalent qualification. Your 77% is above the stated threshold.",url:"https://www.rbi.org.in/"},
          {name:"SEBI Grade A — General",threshold:"60% graduation",detail:"Graduation in any discipline (minimum three years after Class XII). Your four-year B.F.Tech and 77% appear to match the education route.",url:"https://www.sebi.gov.in/"},
          {name:"NABARD Grade A — General",threshold:"60% graduation",detail:"Bachelor's degree in any subject under the General discipline route. Your 77% is above the stated threshold.",url:"https://www.nabard.org/"}
        ].map((exam)=><article className="ep-eligibility-card" key={exam.name}>
          <div className="ep-eligibility-card-top"><b>{exam.name}</b><span>Education matched</span></div>
          <strong>{exam.threshold}</strong><p>{exam.detail}</p>
          <a href={exam.url} target="_blank" rel="noreferrer">Check official notification <ExternalLink size={12}/></a>
        </article>)}
      </div>
      <p className="ep-eligibility-disclaimer">Important: This is an academic-qualification match, not final exam eligibility. Age limits, category-based relaxation, nationality, attempts, stream-specific conditions and the notification's cut-off date still need checking. Your date of birth and category have not been provided, so those checks are pending.</p>
    </section>
    <section className="ep-home-exams"><div className="ep-section-title"><div><span className="ep-eyebrow">START HERE</span><h2>Choose an exam</h2></div><span>{EXAMS.length} exam libraries</span></div><div className="ep-exam-grid">{EXAMS.map((exam) => <Link key={exam.slug} href={`/exam-prep/${exam.slug}`} className="ep-exam-card"><span className="ep-exam-mark"><Landmark size={20}/></span><span className="ep-exam-authority">{exam.authority}</span><b>{exam.name}</b><p>{exam.description}</p><span className="ep-open-library">Open exam library <ChevronRight size={15}/></span></Link>)}</div></section>
    <section className="ep-home-videos"><div className="ep-section-title"><div><span className="ep-eyebrow">WATCH ON THIS PAGE</span><h2>Official learning videos</h2><p>Selected videos from RBI, SEBI and NABARD. More topic-wise videos can be added as they are verified.</p></div></div><div className="ep-video-filters" role="group" aria-label="Filter videos">{[{id:"all",label:"All exams"},{id:"rbi",label:"RBI"},{id:"sebi",label:"SEBI"},{id:"nabard",label:"NABARD"}].map((item)=><button key={item.id} className={filter===item.id?"active":""} onClick={()=>setFilter(item.id)}>{item.label}</button>)}</div><div className="ep-home-video-grid">{videos.map((video)=><article className="ep-home-video-card" key={video.id}><VideoEmbed id={video.id} title={video.title}/><div className="ep-home-video-copy"><span className="ep-eyebrow">{video.publisher}</span><h3>{video.title}</h3><p>{video.description}</p><a href={video.sourceUrl} target="_blank" rel="noreferrer">Publisher source <ExternalLink size={12}/></a></div></article>)}</div></section>
    <footer className="ep-home-footer"><span><BookOpen size={15}/> ExamPath · Simple folders. Focused preparation.</span><span>Videos remain on their original YouTube publisher channels.</span></footer>
  </main>;
}
