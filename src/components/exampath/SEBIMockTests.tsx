"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase";

type Paper = { id: string; test_number: number; title: string; description: string; duration_minutes: number; total_questions: number; total_marks: number };
type Question = { id: string; section: string; question_order: number; question: string; options: string[]; correct_option: number; explanation: string; marks: number; negative_marks: number };
const PAPER_I = ["general_awareness", "english", "quantitative_aptitude", "reasoning"];
const PAPER_II = ["commerce_accountancy", "management", "finance", "costing", "companies_act", "economics"];
const LABELS: Record<string, string> = {
  general_awareness: "General Awareness", english: "English Language",
  quantitative_aptitude: "Quantitative Aptitude", reasoning: "Reasoning",
  commerce_accountancy: "Commerce & Accountancy", management: "Management",
  finance: "Finance", costing: "Costing", companies_act: "Companies Act", economics: "Economics"
};
export function SEBIMockTests() {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [papers, setPapers] = useState<Paper[]>([]);
  const [paper, setPaper] = useState<Paper | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activePaper, setActivePaper] = useState<1 | 2>(1);
  const [activeSection, setActiveSection] = useState("general_awareness");
  const [remaining, setRemaining] = useState({ 1: 3600, 2: 2400 });
  const [error, setError] = useState("");
  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    supabase.from("rbi_gk_mock_tests").select("id,test_number,title,description,duration_minutes,total_questions,total_marks")
      .eq("exam_code", "SEBI_GRADE_A").eq("phase", "PHASE_I").eq("status", "published").order("test_number")
      .then(({ data, error }) => { if (error) setError(error.message); setPapers((data || []) as Paper[]); setLoading(false); });
  }, [supabase]);
  const loadPaper = async (selected: Paper) => {
    if (!supabase) return;
    setLoading(true); setError("");
    const { data, error } = await supabase.from("rbi_gk_mock_test_questions")
      .select("id,section,question_order,question,options,correct_option,explanation,marks,negative_marks")
      .eq("mock_test_id", selected.id).order("section").order("question_order");
    if (error) { setError(error.message); setLoading(false); return; }
    const valid = (data || []).filter((q: any) => q.question?.trim() && Array.isArray(q.options) && q.options.length === 5 &&
      Number.isInteger(q.correct_option) && q.correct_option >= 0 && q.correct_option < 5 && q.explanation?.trim());
    setPaper(selected); setQuestions(valid as Question[]); setAnswers({}); setRemaining({ 1: 3600, 2: 2400 });
    setActivePaper(1); setActiveSection("general_awareness"); setStarted(false); setSubmitted(false); setLoading(false);
    if (valid.length !== 130) setError(`This paper is not ready: expected 130 validated questions, found ${valid.length}.`);
  };
  useEffect(() => {
    if (!started || submitted) return;
    const timer = window.setInterval(() => {
      setRemaining(current => {
        const left = current[activePaper];
        if (left <= 1) { window.clearInterval(timer); return { ...current, [activePaper]: 0 }; }
        return { ...current, [activePaper]: left - 1 };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [started, submitted, activePaper]);
  useEffect(() => {
    if (!started || submitted) return;
    if (activePaper === 1 && remaining[1] === 0) { setActivePaper(2); setActiveSection("commerce_accountancy"); }
    if (activePaper === 2 && remaining[2] === 0) setSubmitted(true);
  }, [remaining, started, submitted, activePaper]);
  const sections = activePaper === 1 ? PAPER_I : PAPER_II;
  const sectionQuestions = questions.filter(q => q.section === activeSection);
  const score = questions.reduce((total, q) => answers[q.id] === undefined ? total : total + (answers[q.id] === q.correct_option ? q.marks : -q.negative_marks), 0);
  const format = (v: number) => `${String(Math.floor(v / 3600)).padStart(2, "0")}:${String(Math.floor(v % 3600 / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`;
  if (!paper) return <main className="ep-library">
    <header className="ep-library-top"><Link href="/exam-prep/sebi-grade-a">← SEBI Grade A</Link><b>Phase I · Full-length mocks</b></header>
    <section className="ep-page-heading"><span className="ep-eyebrow">GENERAL STREAM · PHASE I</span><h1>SEBI Grade A Mock Tests</h1>
      <p>Each full mock: 130 questions · 200 marks · 100 minutes · 1/4 negative marking. Paper I cut-off: 30%; Paper II: 40%; aggregate: 40%.</p>
      {loading ? <p>Loading published mock tests…</p> : error ? <p className="ep-inline-note">{error}</p> : papers.length ? <div className="ep-subject-list">{papers.map(p => <button className="ep-subject-row" key={p.id} onClick={() => loadPaper(p)}><b>{p.title}</b><span>{p.total_questions} questions · {p.duration_minutes} min</span><span>Start mock →</span></button>)}</div> : <p>Mocks are being prepared and will appear here only after content and answer-key validation.</p>}
    </section>
  </main>;
  return <main className="ep-library">
    <header className="ep-library-top"><button onClick={() => setPaper(null)}>← All SEBI mocks</button><b>{paper.title}</b></header>
    <section className="ep-page-heading">
      <span className="ep-eyebrow">PAPER {activePaper} · {activePaper === 1 ? "60 MINUTES" : "40 MINUTES"}</span>
      <h1>{submitted ? "Mock submitted" : started ? "Mock in progress" : "Ready to begin?"}</h1>
      <p>Paper I: 80 questions / 100 marks / 60 minutes · Paper II: 50 questions / 100 marks / 40 minutes. Minimum cut-offs: Paper I 30%, Paper II 40%, aggregate 40%. Wrong answer: −1/4 of question marks.</p>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", fontWeight: 800 }}><span>Paper I: {format(remaining[1])}</span><span>Paper II: {format(remaining[2])}</span></div>
      {!started && !submitted && <button className="ep-primary-link" onClick={() => setStarted(true)}>Start 100-minute mock</button>}
      {started && !submitted && <button className="ep-primary-link" onClick={() => setSubmitted(true)}>Submit full mock</button>}
      {submitted && <><h2>Score: {score.toFixed(2)} / 200</h2><p>Attempted {Object.keys(answers).length} of {questions.length} · Correct {questions.filter(q => answers[q.id] === q.correct_option).length}</p></>}
      {error && <p className="ep-inline-note">{error}</p>}
    </section>
    <div className="ep-subject-list" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <button className="ep-primary-link" disabled={!started || submitted} onClick={() => { setActivePaper(1); setActiveSection("general_awareness"); }}>Paper I</button>
      <button className="ep-primary-link" disabled={!started || submitted || remaining[1] > 0} onClick={() => { setActivePaper(2); setActiveSection("commerce_accountancy"); }}>Paper II</button>
    </div>
    {sections.map(section => <button key={section} className="ep-subject-row" disabled={!started || submitted} onClick={() => setActiveSection(section)}><b>{LABELS[section]}</b><span>{questions.filter(q => q.section === section).length} questions</span>{activeSection === section ? "Selected" : "Open"}</button>)}
    {sectionQuestions.map(q => <article className="ep-material-card ep-question" key={q.id}>
      <b>{q.question_order}. {q.question}</b>
      <div className="ep-options">{q.options.map((option, i) => <label key={i}><input type="radio" name={q.id} disabled={!started || submitted || (activePaper === 2 && remaining[1] > 0)} checked={answers[q.id] === i} onChange={() => setAnswers(a => ({ ...a, [q.id]: i }))}/>{String.fromCharCode(65+i)}. {option}</label>)}</div>
      {submitted && <p className="ep-answer-note">Correct answer: {String.fromCharCode(65+q.correct_option)}. {q.explanation}</p>}
    </article>)}
    {submitted && <button className="ep-primary-link" onClick={() => { setPaper(null); setStarted(false); setSubmitted(false); }}>Back to mock tests</button>}
  </main>;
}
