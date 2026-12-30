"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ExternalLink, ArrowLeft, CalendarDays, BookOpen } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase";

type CurrentAffair = {
  id: string;
  question: string;
  options: string[] | null;
  correct_option: number | null;
  explanation: string | null;
  source_url: string | null;
  source_reference: string | null;
  event_date: string | null;
  paper_code: string | null;
};

const SOURCES = [
  { name: "Bihar Government", url: "https://state.bihar.gov.in/", note: "Department notices, schemes, cabinet decisions and state initiatives." },
  { name: "Bihar Finance Department", url: "https://state.bihar.gov.in/finance/", note: "Bihar Budget, Economic Survey and state finance data." },
  { name: "Press Information Bureau", url: "https://pib.gov.in/", note: "Union government announcements and ministry releases." },
  { name: "Bihar Public Service Commission", url: "https://bpsc.bihar.gov.in/", note: "Official recruitment notices, corrigenda and exam calendar." },
];

export default function BpscAedoCurrentAffairsPage() {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [items, setItems] = useState<CurrentAffair[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [monthFilter, setMonthFilter] = useState("all");

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let alive = true;
    supabase.from("rbi_gk_questions")
      .select("id,question,options,correct_option,explanation,source_url,source_reference,event_date,paper_code")
      .contains("exam_codes", ["BPSC_AEDO"])
      .not("event_date", "is", null)
      .eq("answer_status", "verified")
      .order("event_date", { ascending: false })
      .limit(500)
      .then(({ data, error }) => {
        if (!alive) return;
        if (error) setError(error.message);
        setItems((data || []) as CurrentAffair[]);
        setLoading(false);
      });
    return () => { alive = false; };
  }, [supabase]);

  const monthKey = (date: string) => date.slice(0, 7);
  const months = [...new Set(items.map(item => item.event_date ? monthKey(item.event_date) : "").filter(Boolean))];
  const filtered = items.filter(item => monthFilter === "all" || (item.event_date && monthKey(item.event_date) === monthFilter));
  const grouped = new Map<string, CurrentAffair[]>();
  filtered.forEach(item => {
    const key = item.event_date ? monthKey(item.event_date) : "Undated";
    grouped.set(key, [...(grouped.get(key) || []), item]);
  });
  const formatMonth = (value: string) => {
    const [year, month] = value.split("-");
    return new Date(Number(year), Number(month) - 1, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  };

  return <main className="ep-library">
    <header className="ep-library-top">
      <Link href="/exam-prep/bpsc-aedo" className="ep-library-brand"><span className="ep-mark">E</span><span>ExamPath<small>BPSC AEDO</small></span></Link>
      <Link href="/exam-prep/bpsc-aedo" className="ep-back-link"><ArrowLeft size={15}/> AEDO library</Link>
    </header>
    <div className="ep-breadcrumb"><Link href="/exam-prep">Exams</Link><span>›</span><Link href="/exam-prep/bpsc-aedo">BPSC AEDO</Link><span>›</span><span>Daily General Awareness</span></div>
    <section className="ep-page-heading">
      <span className="ep-eyebrow">SOURCE-VERIFIED CURRENT AFFAIRS</span>
      <h1>Daily General Awareness</h1>
      <p>National, international and Bihar-specific current affairs. Every question should carry its event date, original source, answer and explanation. Items are grouped into month-wise archives for revision.</p>
      <div className="ep-folder-grid">
        <article className="ep-folder-card"><span className="ep-folder-icon"><CalendarDays size={22}/></span><span className="ep-folder-copy"><b>Daily updates</b><small>New source-verified questions by event date</small><em>{items.length} verified items currently available</em></span></article>
        <article className="ep-folder-card"><span className="ep-folder-icon"><BookOpen size={22}/></span><span className="ep-folder-copy"><b>Monthly revision</b><small>Filter and revise current affairs month by month</small><em>{months.length} months with verified items</em></span></article>
      </div>
    </section>

    <section className="ep-phase-section">
      <div className="ep-section-title"><div><span className="ep-eyebrow">MONTHLY ARCHIVE</span><h2>Choose a month</h2></div></div>
      <div className="ep-video-filters">
        <button className={monthFilter === "all" ? "active" : ""} onClick={() => setMonthFilter("all")}>All months</button>
        {months.map(month => <button key={month} className={monthFilter === month ? "active" : ""} onClick={() => setMonthFilter(month)}>{formatMonth(month)}</button>)}
      </div>
      {error && <p className="ep-inline-note">Could not load current affairs: {error}</p>}
      {loading ? <div className="ep-loading">Loading verified current affairs…</div> : filtered.length ? [...grouped.entries()].map(([month, rows]) => <section className="ep-material-card" key={month}>
        <h2>{month === "Undated" ? month : formatMonth(month)}</h2>
        {rows.map((item, index) => <article className="ep-question" key={item.id}>
          <span className="ep-eyebrow">{item.event_date} · {item.paper_code || "GENERAL AWARENESS"}</span>
          <b>{index + 1}. {item.question}</b>
          <div className="ep-options">{(item.options || []).map((option, optionIndex) => <label key={optionIndex}><input type="radio" name={item.id} disabled={revealed[item.id]} checked={answers[item.id] === optionIndex} onChange={() => setAnswers(current => ({ ...current, [item.id]: optionIndex }))}/>{String.fromCharCode(65 + optionIndex)}. {option}</label>)}</div>
          {!revealed[item.id] ? <button className="ep-secondary-button" disabled={answers[item.id] === undefined} onClick={() => setRevealed(current => ({ ...current, [item.id]: true }))}>Check answer</button> : <p className="ep-answer-note">Your answer: {answers[item.id] === undefined ? "Not attempted" : String.fromCharCode(65 + answers[item.id])}. Correct answer: {item.correct_option === null ? "Pending" : String.fromCharCode(65 + item.correct_option)}. {item.explanation}</p>}
          {(item.source_url || item.source_reference) && <a href={item.source_url || item.source_reference || "#"} target="_blank" rel="noreferrer" className="ep-official-link">Original source <ExternalLink size={13}/></a>}
        </article>)}
      </section>) : <article className="ep-material-card"><span className="ep-eyebrow">ARCHIVE READY · CONTENT BEING VERIFIED</span><h2>No verified daily questions yet</h2><p>The daily and monthly archive is set up, but it will only show questions after the event date, answer, explanation and source link have been checked. It will not fill the archive with unverified or invented current affairs.</p></article>}
    </section>

    <section className="ep-phase-section">
      <div className="ep-section-title"><div><span className="ep-eyebrow">PRIMARY SOURCES</span><h2>Where the facts are verified</h2><p>Use newspapers and educational channels for discovery and context; verify every date, number and claim against the original source before publishing a question.</p></div></div>
      <div className="ep-subject-list">{SOURCES.map(source => <a key={source.name} className="ep-subject-row" href={source.url} target="_blank" rel="noreferrer"><span><b>{source.name}</b><small>{source.note}</small></span><ExternalLink size={15}/></a>)}</div>
    </section>
  </main>;
}
