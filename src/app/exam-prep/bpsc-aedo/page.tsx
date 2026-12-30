"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink, BookOpen, ClipboardList, Clock3, FileText } from "lucide-react";

const notification = "https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/AEDO-Advt-No.-16-2026_BPSC-20261126-d39c5b.pdf";

const syllabus = [
  { title: "General Science", topics: "Everyday science and core concepts across physics, chemistry, biology and applied science." },
  { title: "Current Affairs", topics: "National and international events of importance; government initiatives, institutions, reports and major developments." },
  { title: "Indian History and Bihar History", topics: "Ancient, medieval and modern Indian history; important features and events of Bihar's history." },
  { title: "Geography of India and Bihar", topics: "Physical and general geography; Bihar's major physiographic divisions and important rivers." },
  { title: "Indian Polity", topics: "Constitution, governance, political system, institutions, rights, duties and public administration basics." },
  { title: "Indian Economy and Bihar Economy", topics: "Indian economic system and major changes in Bihar's economy after Independence." },
  { title: "National Movement", topics: "Indian freedom movement, with particular focus on Bihar's contribution." },
  { title: "General Mental Ability", topics: "Reasoning and problem-solving ability as prescribed for the preliminary screening paper." },
];

const aptitude = [
  "Number system, whole-number calculations, decimals and fractions",
  "Relationships between numbers and basic arithmetic operations",
  "Percentages, ratio and proportion, averages",
  "Interest, profit and loss",
  "Analogy, similarities and differences",
  "Spatial visualisation and spatial orientation",
  "Problem solving, analysis, visual memory, discrimination and observation",
  "Relationship concepts and arithmetic reasoning",
  "Verbal and figure classification",
  "Arithmetic number series and non-verbal series",
  "Coding and decoding",
];

export default function BpscAedoPage() {
  return <main className="ep-library">
    <header className="ep-library-top">
      <Link href="/exam-prep" className="ep-library-brand"><span className="ep-mark">E</span><span>ExamPath<small>STUDY LIBRARY</small></span></Link>
      <Link href="/exam-prep" className="ep-back-link"><ArrowLeft size={15}/> All exams</Link>
    </header>
    <div className="ep-breadcrumb"><Link href="/exam-prep">Exams</Link><span>›</span><span>BPSC AEDO</span></div>
    <section className="ep-exam-intro">
      <span className="ep-eyebrow">BIHAR PUBLIC SERVICE COMMISSION · ADVERTISEMENT NO. 16/2026</span>
      <h1>Assistant Education Development Officer (AEDO)</h1>
      <p>Complete exam guide based on the latest BPSC notification for the Education Department, Bihar. The earlier Advertisement No. 87/2025 was cancelled and replaced by Advertisement No. 16/2026.</p>
      <a href={notification} target="_blank" rel="noreferrer" className="ep-official-link">Read official BPSC notification <ExternalLink size={14}/></a>
      <a href="https://bpsc.bihar.gov.in/" target="_blank" rel="noreferrer" className="ep-official-link" style={{marginLeft:16}}>BPSC official website <ExternalLink size={14}/></a>
    </section>

    <section className="ep-phase-section">
      <div className="ep-section-title"><div><span className="ep-eyebrow">SELECTION PROCESS</span><h2>Two written stages, then document verification</h2></div></div>
      <div className="ep-folder-grid">
        <article className="ep-folder-card"><span className="ep-folder-icon"><ClipboardList size={23}/></span><span className="ep-folder-copy"><b>Preliminary examination</b><small>General Studies · 150 marks · 150 MCQs · 2 hours</small><em>Screening test for shortlisting candidates to Mains</em></span></article>
        <article className="ep-folder-card"><span className="ep-folder-icon"><BookOpen size={23}/></span><span className="ep-folder-copy"><b>Main examination</b><small>Three objective papers · 100 marks each · 2 hours each</small><em>General Language, General Studies and General Aptitude</em></span></article>
        <article className="ep-folder-card"><span className="ep-folder-icon"><FileText size={23}/></span><span className="ep-folder-copy"><b>Document verification</b><small>Original certificates and eligibility documents</small><em>No interview is prescribed in Advertisement No. 16/2026</em></span></article>
      </div>
    </section>

    <section className="ep-phase-section">
      <div className="ep-section-title"><div><span className="ep-eyebrow">EXAM PATTERN</span><h2>Prelims and Mains structure</h2></div></div>
      <div className="ep-material-card">
        <h3>Preliminary examination</h3>
        <p><b>One paper: General Studies</b> · 150 objective questions · 150 marks · 120 minutes.</p>
        <p>Five options (A–E) are provided. Mark option E when you choose not to answer. An unanswered question with no option marked attracts a one-third-mark penalty. Each incorrect answer also attracts a one-third-mark penalty.</p>
        <p>Prelims is a screening test. Category-wise minimum qualifying marks are specified in the notification; the number shortlisted for Mains is up to ten times the notified vacancies, subject to the stated tie rule.</p>
      </div>
      <div className="ep-material-card">
        <h3>Main examination</h3>
        <div className="ep-subject-list">
          <div className="ep-subject-row"><b>Paper I · General Language</b><span>100 questions · 100 marks · 2 hours</span><span>English 30 marks + Hindi 70 marks; qualifying paper, minimum 30% in each language</span></div>
          <div className="ep-subject-row"><b>Paper II · General Studies</b><span>100 questions · 100 marks · 2 hours</span><span>Merit paper</span></div>
          <div className="ep-subject-row"><b>Paper III · General Aptitude</b><span>100 questions · 100 marks · 2 hours</span><span>Merit paper</span></div>
        </div>
        <p>Negative marking of one-third mark applies in Mains too. The final merit list is based on Mains marks; General Language is qualifying.</p>
      </div>
    </section>

    <section className="ep-phase-section">
      <div className="ep-section-title"><div><span className="ep-eyebrow">OFFICIAL SYLLABUS</span><h2>Prelims and Mains General Studies</h2><p>The notification gives a common broad GS syllabus for both stages. The study topics below unpack those notified areas into practical folders without adding unrelated subjects.</p></div></div>
      <div className="ep-subject-list">{syllabus.map((item, i) => <article className="ep-subject-row" key={item.title}><span className="ep-folder-icon">{String(i+1).padStart(2,"0")}</span><span><b>{item.title}</b><small>{item.topics}</small></span></article>)}</div>
    </section>

    <section className="ep-phase-section">
      <div className="ep-section-title"><div><span className="ep-eyebrow">MAINS · PAPER III</span><h2>General Aptitude topic checklist</h2><p>These topics are taken from the detailed General Aptitude syllabus in the official notification.</p></div></div>
      <div className="ep-subject-list">{aptitude.map((topic, i) => <div className="ep-subject-row" key={topic}><span className="ep-folder-icon">{String(i+1).padStart(2,"0")}</span><b>{topic}</b></div>)}</div>
    </section>

    <section className="ep-phase-section">
      <div className="ep-section-title"><div><span className="ep-eyebrow">MAINS · PAPER I</span><h2>General Language</h2><p>Objective questions test practical understanding and correct use of both languages.</p></div></div>
      <div className="ep-folder-grid">
        <article className="ep-folder-card"><span className="ep-folder-icon">EN</span><span className="ep-folder-copy"><b>General English · 30 marks</b><small>Language usage and comprehension skills.</small><em>Qualifying: minimum 30%</em></span></article>
        <article className="ep-folder-card"><span className="ep-folder-icon">हि</span><span className="ep-folder-copy"><b>General Hindi · 70 marks</b><small>Language usage and comprehension skills.</small><em>Qualifying: minimum 30%</em></span></article>
      </div>
    </section>

    <section className="ep-next-step"><div><span className="ep-eyebrow">IMPORTANT FORMAT RULE</span><h2>Do not leave an OMR answer blank</h2><p>The official five-option format requires option E when you do not want to answer. Leaving all five options unmarked attracts the same one-third-mark deduction.</p></div><a href={notification} target="_blank" rel="noreferrer" className="ep-primary-link">Verify in official notification <ExternalLink size={15}/></a></section>
    <footer className="ep-home-footer"><span><Clock3 size={15}/> Pattern checked against BPSC Advertisement No. 16/2026 dated 26 November 2026.</span><span>Always follow later BPSC corrigenda if issued.</span></footer>
  </main>;
}
