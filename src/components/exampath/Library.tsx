"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ChevronRight, ExternalLink, FileText, Folder, Video } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase";
import AudioControls from "@/components/exampath/AudioControls";
import { getExam, slugify, videosForExam, videosForTopic } from "@/lib/exampath-content";

type SyllabusItem = {
  id: string;
  exam_code: string;
  section: string;
  paper: string;
  subject: string;
  topic: string;
  subtopic: string;
  priority: string;
  status: string;
  phase: string | null;
  stream: string | null;
  official_source_url: string | null;
  sort_order: number;
};

type Lesson = {
  id: string;
  title: string;
  summary: string;
  section: string;
  beginner_explanation: string | null;
  background_context: string | null;
  exam_relevance: string | null;
  key_takeaways: string[] | null;
  audio_script: string | null;
  transcript: string | null;
  source_name: string | null;
  source_url: string | null;
  estimated_minutes: number | null;
  quality_status: string | null;
  exam_codes: string[] | null;
  syllabus_item_ids: string[] | null;
};

type LessonSection = { id: string; lesson_id: string; section_order: number; section_type: string; heading: string; content: string; question_ids: string[] | null };
type Question = { id: string; lesson_id: string; question: string; options: string[]; correct_option: number; explanation: string; why_others_wrong: string | null; answer_status: string };

function VideoEmbed({ id, title }: { id: string; title: string }) {
  return <div className="ep-video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`} title={title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>;
}

function PageShell({ children, examSlug, current }: { children: React.ReactNode; examSlug: string; current: string }) {
  const exam = getExam(examSlug);
  return <main className="ep-library">
    <header className="ep-library-top">
      <Link href="/exam-prep" className="ep-library-brand"><span className="ep-mark">E</span><span>ExamPath<small>STUDY LIBRARY</small></span></Link>
      <Link href="/exam-prep" className="ep-back-link"><ArrowLeft size={15}/> All exams</Link>
    </header>
    <div className="ep-breadcrumb"><Link href="/exam-prep">Exams</Link><ChevronRight size={13}/><Link href={`/exam-prep/${examSlug}`}>{exam?.name || "Exam"}</Link>{current && <><ChevronRight size={13}/><span>{current}</span></>}</div>
    {children}
  </main>;
}

export function ExamFolderPage({ examSlug }: { examSlug: string }) {
  const exam = getExam(examSlug);
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [syllabusCount, setSyllabusCount] = useState<number | null>(null);
  const [lessonCount, setLessonCount] = useState<number | null>(null);
  const [loadError, setLoadError] = useState("");
  useEffect(() => {
    if (!supabase || !exam) return;
    let alive = true;
    Promise.all([
      supabase.from("rbi_gk_syllabus_items").select("id", { count: "exact", head: true }).eq("exam_code", exam.code),
      supabase.from("rbi_gk_lessons").select("id", { count: "exact", head: true }).eq("status", "published").eq("quality_status", "verified").contains("exam_codes", [exam.code]),
    ]).then(([syllabus, lessons]) => {
      if (!alive) return;
      if (syllabus.error || lessons.error) setLoadError("Some library counts could not be loaded. You can still open the folders.");
      setSyllabusCount(syllabus.count ?? 0);
      setLessonCount(lessons.count ?? 0);
    });
    return () => { alive = false; };
  }, [supabase, exam]);
  if (!exam) return <PageShell examSlug={examSlug} current="Not found"><div className="ep-empty"><h1>Exam not found</h1><Link href="/exam-prep">Return to exams</Link></div></PageShell>;
  return <PageShell examSlug={examSlug} current="Overview">
    <section className="ep-exam-intro">
      <span className="ep-eyebrow">{exam.authority}</span>
      <h1>{exam.name}</h1>
      <p>{exam.description} Choose a folder to get started.</p>
      <a href={exam.officialUrl} target="_blank" rel="noreferrer" className="ep-official-link">Official website <ExternalLink size={14}/></a>
    </section>
    {loadError && <p className="ep-inline-note">{loadError}</p>}
    <section className="ep-folder-grid" aria-label="Study folders">
      <Link href={`/exam-prep/${examSlug}/syllabus`} className="ep-folder-card">
        <span className="ep-folder-icon"><Folder size={23}/></span>
        <span className="ep-folder-copy"><b>Syllabus</b><small>Subjects, topics and subtopics</small><em>{syllabusCount === null ? "Open folder" : `${syllabusCount} syllabus entries`}</em></span><ChevronRight size={18}/>
      </Link>
      <Link href={`/exam-prep/${examSlug}/videos`} className="ep-folder-card">
        <span className="ep-folder-icon"><Video size={23}/></span>
        <span className="ep-folder-copy"><b>Video library</b><small>Official and selected learning videos</small><em>{videosForExam(examSlug).length} videos available</em></span><ChevronRight size={18}/>
      </Link>
      <a href={exam.officialUrl} target="_blank" rel="noreferrer" className="ep-folder-card">
        <span className="ep-folder-icon"><FileText size={23}/></span>
        <span className="ep-folder-copy"><b>Official notifications</b><small>Recruitment updates and original documents</small><em>Open official source</em></span><ExternalLink size={17}/>
      </a>
   </section>
    <section className="ep-next-step"><div><span className="ep-eyebrow">RECOMMENDED START</span><h2>Start with the syllabus</h2><p>Open a subject, choose a topic, then study its notes, audio and related videos.</p></div><Link href={`/exam-prep/${examSlug}/syllabus`} className="ep-primary-link">Browse syllabus <ChevronRight size={16}/></Link></section>
  </PageShell>;
}

export function SyllabusFolderPage({ examSlug }: { examSlug: string }) {
  const exam = getExam(examSlug);
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [items, setItems] = useState<SyllabusItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!supabase || !exam) { setLoading(false); return; }
    let alive = true;
    supabase.from("rbi_gk_syllabus_items").select("id,exam_code,section,paper,subject,topic,subtopic,priority,status,phase,stream,official_source_url,sort_order").eq("exam_code", exam.code).order("sort_order").then(({ data, error }) => {
      if (!alive) return;
      if (error) setError(error.message);
      setItems((data || []) as SyllabusItem[]);
      setLoading(false);
    });
    return () => { alive = false; };
  }, [supabase, exam]);
  const groups = useMemo(() => {
    const map = new Map<string, SyllabusItem[]>();
    items.forEach((item) => map.set(item.subject || "Other topics", [...(map.get(item.subject || "Other topics") || []), item]));
    return [...map.entries()];
  }, [items]);
  if (!exam) return <PageShell examSlug={examSlug} current="Syllabus"><h1>Exam not found</h1></PageShell>;
  return <PageShell examSlug={examSlug} current="Syllabus">
    <section className="ep-page-heading"><span className="ep-eyebrow">{exam.name}</span><h1>Syllabus</h1><p>Choose a subject folder to see its topics.</p></section>
    {error && <p className="ep-inline-note">Could not load syllabus: {error}</p>}
    {loading ? <div className="ep-loading">Loading syllabus folders…</div> : groups.length ? <div className="ep-subject-list">{groups.map(([subject, rows]) => <Link key={subject} href={`/exam-prep/${examSlug}/syllabus/${slugify(subject)}`} className="ep-subject-row"><span className="ep-folder-icon"><Folder size={21}/></span><span><b>{subject}</b><small>{[...new Set(rows.map((row) => row.paper).filter(Boolean))].join(" · ") || "Syllabus topics"}</small></span><em>{new Set(rows.map((row) => row.topic)).size} topics</em><ChevronRight size={17}/></Link>)}</div> : <div className="ep-empty"><h2>Syllabus is being organised</h2><p>There are no syllabus entries available for this exam yet.</p></div>}
  </PageShell>;
}

export function SubjectTopicsPage({ examSlug, subjectSlug }: { examSlug: string; subjectSlug: string }) {
  const exam = getExam(examSlug);
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [items, setItems] = useState<SyllabusItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!supabase || !exam) { setLoading(false); return; }
    let alive = true;
    supabase.from("rbi_gk_syllabus_items").select("id,exam_code,section,paper,subject,topic,subtopic,priority,status,phase,stream,official_source_url,sort_order").eq("exam_code", exam.code).order("sort_order").then(({ data, error }) => {
      if (!alive) return;
      if (error) setError(error.message);
      setItems(((data || []) as SyllabusItem[]).filter((item) => slugify(item.subject || "other-topics") === subjectSlug));
      setLoading(false);
    });
    return () => { alive = false; };
  }, [supabase, exam, subjectSlug]);
  const subject = items[0]?.subject || subjectSlug.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  const topicGroups = useMemo(() => {
    const map = new Map<string, SyllabusItem[]>();
    items.forEach((item) => map.set(item.topic, [...(map.get(item.topic) || []), item]));
    return [...map.entries()];
  }, [items]);
  if (!exam) return <PageShell examSlug={examSlug} current="Topics"><h1>Exam not found</h1></PageShell>;
  return <PageShell examSlug={examSlug} current={subject}>
    <section className="ep-page-heading"><span className="ep-eyebrow">{exam.name} · SYLLABUS</span><h1>{subject}</h1><p>Open a topic to see its study material, audio, questions and videos.</p></section>
    {error && <p className="ep-inline-note">Could not load topics: {error}</p>}
    {loading ? <div className="ep-loading">Loading topics…</div> : topicGroups.length ? <div className="ep-topic-list">{topicGroups.map(([topic, rows], index) => <article className="ep-topic-row ep-topic-group" key={topic}><div className="ep-topic-main"><span className="ep-topic-number">{String(index + 1).padStart(2, "0")}</span><div><b>{topic}</b><small>{rows.length} subtopic{rows.length === 1 ? "" : "s"}</small></div></div><div className="ep-topic-subtopics">{rows.map((row) => <Link key={row.id} href={`/exam-prep/${examSlug}/topic/${row.id}`}><span>{row.subtopic || "Open topic material"}</span><ChevronRight size={14}/></Link>)}</div></article>)}</div> : <div className="ep-empty"><h2>Topics are being organised</h2><p>This subject does not have mapped topics yet.</p></div>}
  </PageShell>;
}

export function TopicMaterialPage({ examSlug, topicId }: { examSlug: string; topicId: string }) {
  const exam = getExam(examSlug);
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [topic, setTopic] = useState<SyllabusItem | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [sections, setSections] = useState<LessonSection[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  useEffect(() => {
    if (!supabase || !exam) { setLoading(false); return; }
    let alive = true;
    (async () => {
      const { data: topicData, error: topicError } = await supabase.from("rbi_gk_syllabus_items").select("id,exam_code,section,paper,subject,topic,subtopic,priority,status,phase,stream,official_source_url,sort_order").eq("id", topicId).eq("exam_code", exam.code).maybeSingle();
      if (!alive) return;
      if (topicError) setError(topicError.message);
      if (!topicData) { setLoading(false); return; }
      setTopic(topicData as SyllabusItem);
      const { data: lessonData, error: lessonError } = await supabase.from("rbi_gk_lessons").select("id,title,summary,section,beginner_explanation,background_context,exam_relevance,key_takeaways,audio_script,transcript,source_name,source_url,estimated_minutes,quality_status,exam_codes,syllabus_item_ids").eq("status", "published").eq("quality_status", "verified").contains("syllabus_item_ids", [topicId]).contains("exam_codes", [exam.code]).limit(20);
      if (!alive) return;
      if (lessonError) setError(lessonError.message);
      const verifiedLessons = (lessonData || []) as Lesson[];
      setLessons(verifiedLessons);
      if (verifiedLessons.length) {
        const lessonIds = verifiedLessons.map((item) => item.id);
        const [sectionResult, questionResult] = await Promise.all([
          supabase.from("exam_lesson_sections").select("id,lesson_id,section_order,section_type,heading,content,question_ids").in("lesson_id", lessonIds).order("section_order"),
          supabase.from("rbi_gk_questions").select("id,lesson_id,question,options,correct_option,explanation,why_others_wrong,answer_status").in("lesson_id", lessonIds).eq("answer_status", "verified"),
        ]);
        if (!alive) return;
        if (sectionResult.error || questionResult.error) setError("Some lesson materials could not be loaded.");
        setSections((sectionResult.data || []) as LessonSection[]);
        setQuestions((questionResult.data || []) as Question[]);
      }
      setLoading(false);
    })();
    return () => { alive = false; };
  }, [supabase, exam, topicId]);
  const videos = topic ? videosForTopic(examSlug, topic) : [];
  if (!exam) return <PageShell examSlug={examSlug} current="Topic"><h1>Exam not found</h1></PageShell>;
  return <PageShell examSlug={examSlug} current={topic?.topic || "Topic"}>
    <section className="ep-page-heading"><span className="ep-eyebrow">{exam.name} · {topic?.subject || "SYLLABUS"}</span><h1>{topic?.topic || (loading ? "Loading topic…" : "Topic not found")}</h1>{topic?.subtopic && <p>{topic.subtopic}</p>}</section>
    {error && <p className="ep-inline-note">{error}</p>}
    {loading ? <div className="ep-loading">Loading topic materials…</div> : !topic ? <div className="ep-empty"><h2>Topic not found</h2><Link href={`/exam-prep/${examSlug}/syllabus`}>Return to syllabus</Link></div> : <div className="ep-material-layout">
      <div className="ep-material-main">
        {lessons.length ? <>
          {lessons.map((lesson) => <section className="ep-lesson-group" key={lesson.id}>
            <article className="ep-material-card"><span className="ep-eyebrow">START FROM ZERO · VERIFIED LESSON</span><h2>{lesson.title}</h2><p>{lesson.summary}</p>{lesson.beginner_explanation && <div className="ep-reading-copy">{lesson.beginner_explanation}</div>}</article>
            {lesson.background_context && <article className="ep-material-card"><h3>Background and everyday example</h3><div className="ep-reading-copy">{lesson.background_context}</div></article>}
            {lesson.exam_relevance && <article className="ep-material-card"><h3>Why this matters in {exam.name}</h3><div className="ep-reading-copy">{lesson.exam_relevance}</div></article>}
            {sections.filter((section) => section.lesson_id === lesson.id).map((section) => <article className="ep-material-card" key={section.id}><span className="ep-eyebrow">{section.section_type.replaceAll("_", " ")}</span><h3>{section.heading}</h3><div className="ep-reading-copy">{section.content}</div></article>)}
            {lesson.key_takeaways?.length ? <article className="ep-material-card"><h3>Key takeaways</h3><ul>{lesson.key_takeaways.map((point, index) => <li key={index}>{point}</li>)}</ul></article> : null}
            {lesson.audio_script || lesson.transcript ? <article className="ep-material-card"><h3>Listen to this lesson</h3><p>Audio uses the Hindi voice available on your device or browser.</p><AudioControls script={lesson.audio_script || lesson.transcript || ""}/><details><summary>Read audio transcript</summary><div className="ep-reading-copy">{lesson.audio_script || lesson.transcript}</div></details></article> : null}
            {(lesson.source_name || lesson.source_url) && <article className="ep-material-card"><h3>Original source</h3>{lesson.source_name && <p>{lesson.source_name}</p>}{lesson.source_url && <a href={lesson.source_url} target="_blank" rel="noreferrer" className="ep-official-link">Open source <ExternalLink size={14}/></a>}</article>}
          </section>)}
          {questions.length > 0 ? <article className="ep-material-card"><span className="ep-eyebrow">VERIFIED PRACTICE</span><h3>Exam questions and solutions</h3><p>{questions.length} verified question{questions.length === 1 ? "" : "s"} across the available lessons for this topic.</p>{questions.map((question) => <div className="ep-question" key={question.id}><b>{question.question}</b><div className="ep-options">{(question.options || []).map((option, index) => <label key={index}><input type="radio" name={question.id} checked={answers[question.id] === index} onChange={() => setAnswers((current) => ({ ...current, [question.id]: index }))}/>{String.fromCharCode(65 + index)}. {option}</label>)}</div><button className="ep-secondary-button" disabled={answers[question.id] === undefined} onClick={() => setRevealed((current) => ({ ...current, [question.id]: true }))}>Check answer</button>{revealed[question.id] && <p className="ep-answer-note">{answers[question.id] === question.correct_option ? "Correct." : `Correct answer: ${String.fromCharCode(65 + question.correct_option)}.`} {question.explanation} {question.why_others_wrong || ""}</p>}</div>)}</article> : <article className="ep-material-card"><span className="ep-eyebrow">EXAM PRACTICE</span><h3>Questions are being verified</h3><p>There are no verified questions attached to this topic yet. We will add topic-matched exam questions with answer explanations here. Unverified questions and invented PYQs will not be shown.</p></article>}
        </> : <><article className="ep-material-card"><span className="ep-eyebrow">MATERIAL STATUS</span><h2>Study material is being prepared</h2><p>This topic is already mapped in the syllabus. Its beginner notes, source-checked lessons and practice questions will appear here after review. We will not show unverified content as finished material.</p>{topic.official_source_url && <a href={topic.official_source_url} target="_blank" rel="noreferrer" className="ep-official-link">Read official syllabus source <ExternalLink size={14}/></a>}</article><article className="ep-material-card"><span className="ep-eyebrow">EXAM PRACTICE</span><h3>Questions are being verified</h3><p>Topic-matched questions and detailed solutions will appear here after review.</p></article></>}
      </div>
      <aside className="ep-material-side"><div className="ep-material-card ep-topic-video-card"><span className="ep-eyebrow">TOPIC VIDEO COLLECTION</span><h3>Learn this topic in order</h3><p>Videos are ordered from foundational concepts to recent exam updates. Upload dates are shown wherever verified.</p>{videos.length ? videos.map((video, index) => <div className="ep-side-video" key={video.id}><div className="ep-video-order"><span>{String(index + 1).padStart(2, "0")}</span><span>{video.videoType === "current-update" ? "Recent update" : video.videoType === "exam-practice" ? "Exam practice" : video.videoType === "concept" ? "Concept lesson" : "Foundation"}</span></div><VideoEmbed id={video.id} title={video.title}/><b>{video.title}</b><small>{video.publisher}{video.publishedAt ? ` · Uploaded ${new Date(video.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}` : ""}{video.language ? ` · ${video.language}` : ""}</small><p>{video.description}</p><a href={video.sourceUrl} target="_blank" rel="noreferrer" className="ep-official-link">Open original video <ExternalLink size={13}/></a></div>) : <div className="ep-empty"><p>No video has passed the topic-relevance check yet. We will not fill this section with unrelated or undated videos.</p><Link href={`/exam-prep/${examSlug}/videos`} className="ep-official-link">Browse other topic collections <ChevronRight size={14}/></Link></div>}</div></aside>
    </div>}
  </PageShell>;
}

export function ExamVideosPage({ examSlug }: { examSlug: string }) {
  const exam = getExam(examSlug);
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [topics, setTopics] = useState<SyllabusItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!supabase || !exam) { setLoading(false); return; }
    let alive = true;
    supabase.from("rbi_gk_syllabus_items")
      .select("id,exam_code,section,paper,subject,topic,subtopic,priority,status,phase,stream,official_source_url,sort_order")
      .eq("exam_code", exam.code)
      .order("sort_order")
      .then(({ data, error }) => {
        if (!alive) return;
        if (error) setError(error.message);
        setTopics((data || []) as SyllabusItem[]);
        setLoading(false);
      });
    return () => { alive = false; };
  }, [supabase, exam]);

  if (!exam) return <PageShell examSlug={examSlug} current="Videos"><h1>Exam not found</h1></PageShell>;

  const bankingTopics = topics.filter((item) => item.subject === "Banking Awareness" && !topics.some((other) => other.topic === item.topic && other.id !== item.id && other.subtopic === item.subtopic));
  const topicGroups = [...new Map(bankingTopics.map((item) => [item.topic, item])).values()];

  return <PageShell examSlug={examSlug} current="Video library">
    <section className="ep-page-heading"><span className="ep-eyebrow">{exam.name} · TOPIC-WISE LEARNING</span><h1>Video library</h1><p>Choose a topic to open its complete learning page. Each page keeps its videos, notes, audio and verified exam questions together.</p></section>
    {error && <p className="ep-inline-note">Some syllabus topics could not be loaded: {error}</p>}
    {loading ? <div className="ep-loading">Loading topic collections…</div> : examSlug === "rbi-grade-b" ? <div className="ep-topic-video-library">
      {topicGroups.map((topic, index) => {
        const matches = videosForTopic(examSlug, topic);
        return <Link key={topic.id} href={`/exam-prep/${examSlug}/topic/${topic.id}`} className="ep-topic-video-row">
          <span className="ep-topic-number">{String(index + 1).padStart(2, "0")}</span>
          <span className="ep-topic-video-copy"><b>{topic.topic}</b><small>{topic.subtopic}</small><em>{matches.length ? `${matches.length} reviewed video${matches.length === 1 ? "" : "s"}` : "Video collection being reviewed"}</em></span>
          <span className="ep-topic-video-action">Open topic <ChevronRight size={15}/></span>
        </Link>;
      })}
    </div> : <div className="ep-video-grid">{videosForExam(examSlug).map((video) => <article className="ep-video-card" key={video.id}><VideoEmbed id={video.id} title={video.title}/><div><span className="ep-eyebrow">{video.publisher}</span><h2>{video.title}</h2><p>{video.description}</p><a href={video.sourceUrl} target="_blank" rel="noreferrer">Publisher website <ExternalLink size={13}/></a></div></article>)}</div>}
    <p className="ep-video-disclaimer">Only topic-matched videos are shown inside each topic page. A video is not labelled as a recent update unless its upload date has been checked.</p>
  </PageShell>;
}
