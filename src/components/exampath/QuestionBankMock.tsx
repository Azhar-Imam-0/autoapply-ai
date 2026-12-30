"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import { SEBIMockTests } from "@/components/exampath/SEBIMockTests";
import { BPSCAEDOMockTests } from "@/components/exampath/BPSCAEDOMockTests";

type PracticeQuestion = {
  id: string;
  question: string;
  options: string[];
  correct_option: number;
  explanation: string;
  negative_marks: number | null;
};

const EXAMS: Record<string, { code: string; name: string; back: string }> = {
  "rbi-grade-a": { code: "RBI_GRADE_A", name: "RBI Grade A", back: "/exam-prep/rbi-grade-a" },
  "nabard-grade-a": { code: "NABARD_GRADE_A", name: "NABARD Grade A", back: "/exam-prep/nabard-grade-a" },
  "sebi-grade-a": { code: "SEBI_GRADE_A", name: "SEBI Grade A", back: "/exam-prep/sebi-grade-a" },
  "bpsc-aedo": { code: "BPSC_AEDO", name: "BPSC AEDO", back: "/exam-prep/bpsc-aedo" },
};

export function QuestionBankMock({ examSlug }: { examSlug: string }) {
  if (examSlug === "sebi-grade-a") return <SEBIMockTests />;
  if (examSlug === "bpsc-aedo") return <BPSCAEDOMockTests />;
  return <LegacyQuestionBankMock examSlug={examSlug} />;
}

function LegacyQuestionBankMock({ examSlug }: { examSlug: string }) {
  const exam = EXAMS[examSlug];
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [remaining, setRemaining] = useState(7200);

  useEffect(() => {
    if (!supabase || !exam) { setLoading(false); return; }
    let alive = true;
    (async () => {
      let data: PracticeQuestion[] | null = null;
      let questionError: { message: string } | null = null;
      if (examSlug === "rbi-grade-a") {
        const { data: lessons, error: lessonError } = await supabase
          .from("rbi_gk_lessons")
          .select("id")
          .eq("status", "published")
          .contains("exam_codes", [exam.code]);
        if (lessonError) throw lessonError;
        const lessonIds = (lessons || []).map((lesson: { id: string }) => lesson.id);
        if (!lessonIds.length) {
          if (alive) { setQuestions([]); setLoading(false); }
          return;
        }
        const result = await supabase.from("rbi_gk_questions")
          .select("id,question,options,correct_option,explanation,negative_marks")
          .in("lesson_id", lessonIds)
          .eq("answer_status", "verified")
          .not("correct_option", "is", null)
          .limit(200);
        data = (result.data || []) as PracticeQuestion[];
        questionError = result.error;
      } else {
        const result = await supabase.from("rbi_gk_questions")
          .select("id,question,options,correct_option,explanation,negative_marks")
          .contains("exam_codes", [exam.code])
          .eq("answer_status", "verified")
          .not("correct_option", "is", null)
          .limit(200);
        data = (result.data || []) as PracticeQuestion[];
        questionError = result.error;
      }
      if (!alive) return;
      if (questionError) setError(questionError.message);
      if (questionError) setError(questionError.message);
      const valid = (data || []).filter((q) =>
        q.question?.trim() && Array.isArray(q.options) && q.options.length >= 2 &&
        Number.isInteger(q.correct_option) && q.correct_option >= 0 && q.correct_option < q.options.length &&
        q.explanation?.trim()
      );
      setQuestions(valid.slice(0, 100));
      setLoading(false);
    })().catch((err) => {
      if (alive) { setError(err instanceof Error ? err.message : "Could not load the question bank."); setLoading(false); }
    });
    return () => { alive = false; };
  }, [supabase, exam, examSlug]);

  useEffect(() => {
    if (!started || submitted) return;
    const timer = window.setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) { window.clearInterval(timer); setSubmitted(true); return 0; }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [started, submitted]);

  if (!exam) return <main className="ep-library"><h1>Exam not found</h1><Link href="/exam-prep">Back to exams</Link></main>;

  const score = questions.reduce((total, q) => {
    if (answers[q.id] === undefined) return total;
    return total + (answers[q.id] === q.correct_option ? 1 : -(q.negative_marks ?? 0.25));
  }, 0);
  const formatTime = (value: number) =>
    `${String(Math.floor(value / 3600)).padStart(2, "0")}:${String(Math.floor((value % 3600) / 60)).padStart(2, "0")}:${String(value % 60).padStart(2, "0")}`;

  return <main className="ep-library">
    <header className="ep-library-top"><Link href={exam.back}>← {exam.name}</Link><b>Question-bank practice</b></header>
    <section className="ep-page-heading">
      <span className="ep-eyebrow">TIMED PRACTICE · VERIFIED QUESTION BANK</span>
      <h1>{exam.name} · Practice Set 01</h1>
      <p>{questions.length} verified questions · 120-minute timer · Answers and explanations appear after submission.</p>
      <p>This is a custom mixed practice set drawn from the exam-tagged question bank. It is not labelled as an official-pattern full-length paper; paper-wise mock blueprints must be validated separately.</p>
      {loading ? <p>Loading verified questions…</p> : error ? <p className="ep-inline-note">{error}</p> : !questions.length ? <p className="ep-inline-note">No verified question set is available for this exam yet.</p> : <>
        {!started && !submitted && <button className="ep-primary-link" onClick={() => setStarted(true)}>Start practice set</button>}
        {started && !submitted && <div style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap", fontWeight: 800 }}><span>Time remaining: {formatTime(remaining)}</span><button className="ep-primary-link" onClick={() => setSubmitted(true)}>Submit practice set</button></div>}
        {submitted && <><h2>Score: {score.toFixed(2)} / {questions.length}</h2><p>Attempted {Object.keys(answers).length} of {questions.length} · Correct {questions.filter(q => answers[q.id] === q.correct_option).length}</p><button className="ep-primary-link" onClick={() => { setAnswers({}); setStarted(false); setSubmitted(false); setRemaining(7200); }}>Retake set</button></>}
      </>}
    </section>
    {!loading && questions.map((q, index) => <article className="ep-material-card ep-question" key={q.id}>
      <b>{index + 1}. {q.question}</b>
      <div className="ep-options">{q.options.map((option, optionIndex) => <label key={optionIndex}>
        <input type="radio" name={q.id} disabled={!started || submitted} checked={answers[q.id] === optionIndex} onChange={() => setAnswers((current) => ({ ...current, [q.id]: optionIndex }))} />
        {String.fromCharCode(65 + optionIndex)}. {option}
      </label>)}</div>
      {submitted && <p className="ep-answer-note">Correct answer: {String.fromCharCode(65 + q.correct_option)}. {q.explanation}</p>}
    </article>)}
  </main>;
}
