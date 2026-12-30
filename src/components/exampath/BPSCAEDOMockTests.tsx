"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ClipboardList, Clock3 } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase";

type PracticeQuestion = {
  id: string;
  question: string;
  options: string[];
  correct_option: number;
  explanation: string;
  negative_marks: number | null;
  paper_code: string | null;
};

const PAPERS = [
  { phase: "Prelims", title: "Preliminary · General Studies", detail: "150 questions · 150 marks · 120 minutes", note: "Screening only; includes General Mental Ability." },
  { phase: "Mains Language", title: "Mains Paper I · General Language", detail: "100 questions · 100 marks · 120 minutes", note: "English 30 marks + Hindi 70 marks; minimum 30% separately in both parts." },
  { phase: "Mains GS", title: "Mains Paper II · General Studies", detail: "100 questions · 100 marks · 120 minutes", note: "Merit paper." },
  { phase: "Mains Aptitude", title: "Mains Paper III · General Aptitude", detail: "100 questions · 100 marks · 120 minutes", note: "Merit paper." },
];

export function BPSCAEDOMockTests() {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [remaining, setRemaining] = useState(30 * 60);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!started || submitted) return;
    const timer = window.setInterval(() => {
      setRemaining(value => {
        if (value <= 1) { window.clearInterval(timer); setSubmitted(true); return 0; }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [started, submitted]);

  const loadPractice = async () => {
    if (!supabase) return;
    setLoading(true);
    setError("");
    const { data, error } = await supabase.from("rbi_gk_questions")
      .select("id,question,options,correct_option,explanation,negative_marks,paper_code")
      .contains("exam_codes", ["BPSC_AEDO"])
      .eq("answer_status", "verified")
      .not("correct_option", "is", null)
      .order("created_at", { ascending: true })
      .limit(100);
    if (error) setError(error.message);
    const valid = ((data || []) as PracticeQuestion[]).filter(q =>
      q.question?.trim() && Array.isArray(q.options) && q.options.length === 5 &&
      Number.isInteger(q.correct_option) && q.correct_option >= 0 && q.correct_option <= 3 && q.explanation?.trim()
    );
    setQuestions(valid);
    setAnswers({});
    setRevealed({});
    setRemaining(30 * 60);
    setStarted(false);
    setSubmitted(false);
    setLoading(false);
  };

  const score = questions.reduce((total, q) => {
    const answer = answers[q.id];
    if (answer === 4) return total;
    if (answer === undefined) return total - (q.negative_marks ?? 1 / 3);
    return total + (answer === q.correct_option ? 1 : -(q.negative_marks ?? 1 / 3));
  }, 0);
  const fmt = (value: number) => `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(value % 60).padStart(2, "0")}`;

  return <main className="ep-library">
    <header className="ep-library-top"><Link href="/exam-prep/bpsc-aedo"><ArrowLeft size={15}/> BPSC AEDO</Link><b>Mock tests and practice</b></header>
    {!questions.length ? <>
      <section className="ep-page-heading">
        <span className="ep-eyebrow">OFFICIAL PATTERN · ADVERTISEMENT 16/2026</span>
        <h1>BPSC AEDO · Mock Tests</h1>
        <p>Full-length papers will follow the revised official pattern. The page will keep full tests separate from short topic-wise practice sets.</p>
      </section>
      <div className="ep-folder-grid">{PAPERS.map(paper => <article className="ep-folder-card" key={paper.phase}><span className="ep-folder-icon"><ClipboardList size={22}/></span><span className="ep-folder-copy"><b>{paper.title}</b><small>{paper.detail}</small><em>{paper.note}</em></span></article>)}</div>
      <article className="ep-material-card">
        <span className="ep-eyebrow">PRACTICE BANK</span>
        <h2>Start a short verified practice set</h2>
        <p><b>Current starter set: 16 verified questions · 30 minutes.</b> This is a short practice set, not a full-length Prelims or Mains mock. Full-length papers will be published separately after complete syllabus coverage and answer validation.</p>
        <p>Five options are used, including option E for “I do not wish to answer”. In this practice set, wrong answers and completely blank questions lose one-third mark; option E earns zero.</p>
        <p>These are original syllabus-aligned practice questions, not official BPSC previous-year questions and not a full-length mock.</p>
        {error && <p className="ep-inline-note">{error}</p>}
        <button className="ep-primary-link" disabled={loading} onClick={loadPractice}>{loading ? "Loading questions…" : "Load topic practice set"}</button>
      </article>
    </> : <>
      <section className="ep-page-heading">
        <span className="ep-eyebrow">ORIGINAL PRACTICE · NOT A FULL MOCK</span>
        <h1>{submitted ? "Practice submitted" : "BPSC AEDO topic practice"}</h1>
        <p>{questions.length} verified questions · 30-minute practice timer · Five options per question.</p>
        {!started && !submitted && <button className="ep-primary-link" onClick={() => setStarted(true)}>Start 30-minute practice</button>}
        {started && !submitted && <div style={{display:"flex",gap:16,alignItems:"center",flexWrap:"wrap"}}><b><Clock3 size={15}/> Time remaining: {fmt(remaining)}</b><button className="ep-primary-link" onClick={() => setSubmitted(true)}>Submit practice</button></div>}
        {submitted && <><h2>Score: {score.toFixed(2)} / {questions.length}</h2><p>Attempted: {Object.keys(answers).filter(id => answers[id] !== 4).length} · Marked E: {Object.values(answers).filter(v => v === 4).length} · Correct: {questions.filter(q => answers[q.id] === q.correct_option).length}</p><button className="ep-primary-link" onClick={() => {setQuestions([]);setStarted(false);setSubmitted(false);}}>Back to practice menu</button></>}
      </section>
      {questions.map((q,index) => <article className="ep-material-card ep-question" key={q.id}>
        <b>{index+1}. {q.question}</b>
        <div className="ep-options">{q.options.map((option,i) => <label key={i}><input type="radio" name={q.id} disabled={!started || submitted} checked={answers[q.id] === i} onChange={() => setAnswers(current => ({...current,[q.id]:i}))}/>{String.fromCharCode(65+i)}. {option}</label>)}</div>
        {submitted && <p className="ep-answer-note">Correct answer: {String.fromCharCode(65+q.correct_option)}. {answers[q.id] === undefined ? "No option was marked, so the one-third-mark penalty applies. " : answers[q.id] === 4 ? "Option E selected: no penalty. " : answers[q.id] === q.correct_option ? "Correct. " : "Incorrect; one-third mark deducted. "}{q.explanation}</p>}
      </article>)}
    </>}
  </main>;
}
