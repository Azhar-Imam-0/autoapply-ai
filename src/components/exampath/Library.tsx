"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, BookOpen, ChevronRight, ClipboardList, ExternalLink, FileText, Folder, Video } from "lucide-react";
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

type StudyPhase = "phase-1" | "phase-2" | "paper-1" | "paper-2" | "paper-3";

function belongsToStudyPhase(examSlug: string, item: Pick<SyllabusItem, "phase" | "paper" | "section">, phase?: StudyPhase) {
  if (!phase) return true;
  const label = `${item.phase || ""} ${item.paper || ""}`.toLowerCase().replace(/[–—-]/g, " ");
  if (examSlug === "rbi-grade-a") return phase === "paper-1" ? /paper\s*i(?!i)/.test(label) : phase === "paper-2" && /paper\s*ii/.test(label);
  if (examSlug === "rbi-grade-b") {
    // Older RBI Grade B syllabus rows have no phase label. Infer their official paper
    // from the saved section so those existing topics are not hidden by stage filters.
    const legacyPhaseOne = !item.phase && ["general_awareness", "static_gk"].includes(item.section);
    const legacyPhaseTwo = !item.phase && ["esi", "finance_management"].includes(item.section);
    return phase === "phase-1"
      ? /phase\s*i(?!i)/.test(label) || legacyPhaseOne
      : phase === "phase-2" && (/phase\s*ii/.test(label) || legacyPhaseTwo);
  }
  if (examSlug === "sebi-grade-a") return phase === "phase-1"
    ? /phase\s*i(?!i)/.test(label)
    : phase === "phase-2" && /phase\s*ii|phase\s*i and phase\s*ii/.test(label);
  if (examSlug === "nabard-grade-a") return phase === "phase-1"
    ? /prelim|phase\s*i/.test(label)
    : phase === "phase-2" && /mains|phase\s*ii/.test(label);
  if (examSlug === "bpsc-aedo") {
    if (phase === "phase-1") return item.phase === "PRELIMS";
    if (phase === "paper-1") return item.phase === "MAINS_LANGUAGE";
    if (phase === "paper-2") return item.phase === "MAINS_GS";
    if (phase === "paper-3") return item.phase === "MAINS_APTITUDE";
    return false;
  }
  return false;
}

const STUDY_TRACKS: Record<string, { key: StudyPhase; title: string; description: string }[]> = {
  "rbi-grade-b": [
    { key: "phase-1", title: "Phase I · Preliminary", description: "General Awareness, English, Quantitative Aptitude and Reasoning" },
    { key: "phase-2", title: "Phase II · Mains", description: "ESI, Finance & Management and English Writing Skills" },
  ],
  "rbi-grade-a": [
    { key: "paper-1", title: "Paper I · Objective", description: "Reasoning, Quantitative Aptitude, English Language and General Awareness" },
    { key: "paper-2", title: "Paper II · Descriptive English", description: "Short essays and précis writing" },
  ],
  "nabard-grade-a": [
    { key: "phase-1", title: "Phase I · Prelims", description: "Qualifying sections and merit areas including GA, ESI and ARD" },
    { key: "phase-2", title: "Phase II · Mains", description: "Descriptive English and ESI/ARD or notified specialist paper" },
  ],
  "sebi-grade-a": [
    { key: "phase-1", title: "Phase I · Screening", description: "Paper I common aptitude and Paper II stream-specific syllabus" },
    { key: "phase-2", title: "Phase II · Mains", description: "Descriptive English and stream-specific Paper II syllabus" },
  ],
  "bpsc-aedo": [
    { key: "phase-1", title: "Preliminary Examination", description: "General Studies, Bihar-focused topics and General Mental Ability" },
    { key: "paper-1", title: "Mains Paper I · General Language", description: "General English (30 marks) and General Hindi (70 marks), separately qualifying" },
    { key: "paper-2", title: "Mains Paper II · General Studies", description: "Indian and Bihar history, geography, polity, economy, science and current affairs" },
    { key: "paper-3", title: "Mains Paper III · General Aptitude", description: "Numerical ability, arithmetic, reasoning, series, coding and spatial skills" },
  ],
};

function VideoEmbed({ id, title }: { id: string; title: string }) {
  const src = id.startsWith("PL")
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${id}&rel=0`
    : `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
  return <div className="ep-video-frame"><iframe src={src} title={title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>;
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
    {STUDY_TRACKS[examSlug] && <>
    <section className="ep-phase-section">
      <div className="ep-section-title"><div><span className="ep-eyebrow">WRITTEN EXAMINATION</span><h2>Study by examination stage</h2><p>Existing syllabus entries are filtered by their saved phase and paper labels; shared topics remain visible in each relevant stage.</p></div></div>
      <div className="ep-folder-grid" aria-label="Examination stages">
        {STUDY_TRACKS[examSlug].map((track) => <Link key={track.key} href={`/exam-prep/${examSlug}/syllabus?phase=${track.key}`} className="ep-folder-card"><span className="ep-folder-icon"><Folder size={23}/></span><span className="ep-folder-copy"><b>{track.title}</b><small>{track.description}</small><em>Open stage syllabus</em></span><ChevronRight size={18}/></Link>)}
      </div>
    </section>
    <section className="ep-phase-section">
      <div className="ep-section-title"><div><span className="ep-eyebrow">{examSlug === "bpsc-aedo" ? "AFTER THE WRITTEN EXAM" : "BEYOND WRITTEN EXAMS"}</span><h2>{examSlug === "bpsc-aedo" ? "Document verification preparation" : "Final-stage and assessment preparation"}</h2><p>{examSlug === "bpsc-aedo" ? "Prepare original certificates, category claims and eligibility documents. The current AEDO notification does not prescribe an interview." : "Prepare for the actual final stages prescribed for this exam, with topic coverage, practice drills and video demonstrations."}</p></div></div>
      <Link href={`/exam-prep/${examSlug}/selection-prep`} className="ep-folder-card"><span className="ep-folder-icon"><ClipboardList size={23}/></span><span className="ep-folder-copy"><b>{examSlug === "bpsc-aedo" ? "Document Verification Checklist" : "Complete Selection Preparation"}</b><small>{examSlug === "bpsc-aedo" ? "Degree, marksheets, date-of-birth, domicile and applicable reservation certificates" : "Prepare for every official stage through final interview"}</small><em>Open complete preparation plan</em></span><ChevronRight size={18}/></Link>
    </section>
    </>}
    <section className="ep-folder-grid" aria-label="Study folders">
      <a href={exam.officialUrl} target="_blank" rel="noreferrer" className="ep-folder-card">
        <span className="ep-folder-icon"><FileText size={23}/></span>
        <span className="ep-folder-copy"><b>Official notifications</b><small>Recruitment updates and original documents</small><em>Open official source</em></span><ExternalLink size={17}/>
      </a>
      <Link href={`/exam-prep/${examSlug}/syllabus`} className="ep-folder-card">
        <span className="ep-folder-icon"><Folder size={23}/></span>
        <span className="ep-folder-copy"><b>Syllabus</b><small>Subjects, topics and subtopics</small><em>{syllabusCount === null ? "Open folder" : `${syllabusCount} syllabus entries`}</em></span><ChevronRight size={18}/>
      </Link>
      {<Link href={`/exam-prep/${examSlug}/pyqs`} className="ep-folder-card">
        <span className="ep-folder-icon"><ClipboardList size={23}/></span>
        <span className="ep-folder-copy"><b>{examSlug === "bpsc-aedo" ? "AEDO Previous Papers & Official References" : "Previous Year Papers & Solutions"}</b><small>{examSlug === "bpsc-aedo" ? "Official AEDO notification, exam calendar and clearly labelled practice material" : "Year-wise papers, answer keys and detailed explanations"}</small><em>{examSlug === "bpsc-aedo" ? "No authenticated AEDO PYQs published yet" : "2017–2026 archive · verification in progress"}</em></span><ChevronRight size={18}/>
      </Link>}
      {<Link href={`/exam-prep/${examSlug}/mock-tests`} className="ep-folder-card"><span className="ep-folder-icon"><ClipboardList size={23}/></span><span className="ep-folder-copy"><b>{examSlug === "rbi-grade-b" ? "Phase I Mock Tests" : examSlug === "bpsc-aedo" ? "AEDO Topic-wise Practice" : "Question-bank practice"}</b><small>{examSlug === "rbi-grade-b" ? "Full-length timed papers · 200 questions · 120 minutes" : examSlug === "bpsc-aedo" ? "16 verified five-option questions currently available; full-length papers are still being built" : "Timed practice from verified, exam-tagged questions"}</small><em>{examSlug === "rbi-grade-b" ? "Published practice papers" : examSlug === "bpsc-aedo" ? "Open the 30-minute starter set" : "Open a timed practice set"}</em></span><ChevronRight size={18}/></Link>}
      {examSlug === "bpsc-aedo" && <Link href={`/exam-prep/${examSlug}/syllabus?track=static`} className="ep-folder-card"><span className="ep-folder-icon"><BookOpen size={23}/></span><span className="ep-folder-copy"><b>Static GS & Bihar GK</b><small>History, geography, polity, economy, science and Bihar-specific foundation topics</small><em>Open static syllabus and topic notes</em></span><ChevronRight size={18}/></Link>}
      {examSlug === "bpsc-aedo" && <Link href={`/exam-prep/${examSlug}/current-affairs`} className="ep-folder-card"><span className="ep-folder-icon"><BookOpen size={23}/></span><span className="ep-folder-copy"><b>Daily General Awareness & Monthly Archive</b><small>National, international and Bihar current affairs with dated sources and answer explanations</small><em>Open daily and month-wise revision</em></span><ChevronRight size={18}/></Link>}
      <Link href={`/exam-prep/${examSlug}/videos`} className="ep-folder-card">
        <span className="ep-folder-icon"><Video size={23}/></span>
        <span className="ep-folder-copy"><b>Video library</b><small>Official and selected learning videos</small><em>{videosForExam(examSlug).length} videos available</em></span><ChevronRight size={18}/>
      </Link>
   </section>
    <section className="ep-next-step"><div><span className="ep-eyebrow">RECOMMENDED START</span><h2>Start with the syllabus</h2><p>Open a subject, choose a topic, then study its notes, audio and related videos.</p></div><Link href={`/exam-prep/${examSlug}/syllabus`} className="ep-primary-link">Browse syllabus <ChevronRight size={16}/></Link></section>
  </PageShell>;
}

export function SyllabusFolderPage({ examSlug, phase, track }: { examSlug: string; phase?: StudyPhase; track?: "static" }) {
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
      setItems(((data || []) as SyllabusItem[]).filter((item) => belongsToStudyPhase(examSlug, item, phase) && (track !== "static" || !/current affairs/i.test(`${item.subject || ""} ${item.topic || ""} ${item.section || ""}`))));
      setLoading(false);
    });
    return () => { alive = false; };
  }, [supabase, exam, examSlug, phase, track]);
  const groups = useMemo(() => {
    const map = new Map<string, SyllabusItem[]>();
    items.forEach((item) => map.set(item.subject || "Other topics", [...(map.get(item.subject || "Other topics") || []), item]));
    return [...map.entries()];
  }, [items]);
  if (!exam) return <PageShell examSlug={examSlug} current="Syllabus"><h1>Exam not found</h1></PageShell>;
  const phaseTitle = track === "static" && examSlug === "bpsc-aedo" ? "Static General Studies & Bihar GK" : phase === "phase-1" ? (examSlug === "bpsc-aedo" ? "Preliminary Examination Syllabus" : "Phase I Syllabus") : phase === "phase-2" ? "Phase II Syllabus" : phase === "paper-1" ? "Paper I Syllabus" : phase === "paper-2" ? "Paper II Syllabus" : phase === "paper-3" ? "Paper III Syllabus" : "Syllabus";
  return <PageShell examSlug={examSlug} current={phaseTitle}>
    <section className="ep-page-heading"><span className="ep-eyebrow">{exam.name}</span><h1>{phaseTitle}</h1><p>{track === "static" ? "Static concepts only. Current-affairs topics are kept in the separate daily and monthly General Awareness archive." : "Choose a subject folder to see its topics. Shared syllabus topics remain visible in every applicable paper."}</p></section>
    {error && <p className="ep-inline-note">Could not load syllabus: {error}</p>}
    {loading ? <div className="ep-loading">Loading syllabus folders…</div> : groups.length ? <div className="ep-subject-list">{groups.map(([subject, rows]) => <Link key={subject} href={`/exam-prep/${examSlug}/syllabus/${slugify(subject)}${phase ? `?phase=${phase}` : ""}`} className="ep-subject-row"><span className="ep-folder-icon"><Folder size={21}/></span><span><b>{subject}</b><small>{[...new Set(rows.map((row) => row.paper).filter(Boolean))].join(" · ") || "Syllabus topics"}</small></span><em>{new Set(rows.map((row) => row.topic)).size} topics</em><ChevronRight size={17}/></Link>)}</div> : <div className="ep-empty"><h2>Syllabus is being organised</h2><p>There are no syllabus entries available for this exam yet.</p></div>}
  </PageShell>;
}

export function SubjectTopicsPage({ examSlug, subjectSlug, phase }: { examSlug: string; subjectSlug: string; phase?: StudyPhase }) {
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
      setItems(((data || []) as SyllabusItem[]).filter((item) => slugify(item.subject || "other-topics") === subjectSlug && belongsToStudyPhase(examSlug, item, phase)));
      setLoading(false);
    });
    return () => { alive = false; };
  }, [supabase, exam, subjectSlug, examSlug, phase]);
  const subject = items[0]?.subject || subjectSlug.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  const topicGroups = useMemo(() => {
    const map = new Map<string, SyllabusItem[]>();
    items.forEach((item) => map.set(item.topic, [...(map.get(item.topic) || []), item]));
    return [...map.entries()];
  }, [items]);
  if (!exam) return <PageShell examSlug={examSlug} current="Topics"><h1>Exam not found</h1></PageShell>;
  return <PageShell examSlug={examSlug} current={subject}>
    <section className="ep-page-heading"><span className="ep-eyebrow">{exam.name} · {phase === "phase-1" ? (examSlug === "bpsc-aedo" ? "PRELIMS" : "PHASE I") : phase === "phase-2" ? "PHASE II" : phase === "paper-1" ? "PAPER I" : phase === "paper-2" ? "PAPER II" : phase === "paper-3" ? "PAPER III" : "SYLLABUS"}</span><h1>{subject}</h1><p>Open a topic to see its study material, audio, questions and videos.</p></section>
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
      const { data: lessonData, error: lessonError } = await supabase.from("rbi_gk_lessons").select("id,title,summary,section,beginner_explanation,background_context,exam_relevance,key_takeaways,audio_script,transcript,source_name,source_url,estimated_minutes,quality_status,exam_codes,syllabus_item_ids").eq("status", "published").in("quality_status", ["verified", "needs_review"]).contains("syllabus_item_ids", [topicId]).contains("exam_codes", [exam.code]).limit(20);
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
  const topicVideos = videos.filter((video): video is NonNullable<typeof video> => Boolean(video));
  if (!exam) return <PageShell examSlug={examSlug} current="Topic"><h1>Exam not found</h1></PageShell>;
  return <PageShell examSlug={examSlug} current={topic?.topic || "Topic"}>
    <section className="ep-page-heading"><span className="ep-eyebrow">{exam.name} · {topic?.subject || "SYLLABUS"}</span><h1>{topic?.topic || (loading ? "Loading topic…" : "Topic not found")}</h1>{topic?.subtopic && <p>{topic.subtopic}</p>}</section>
    {error && <p className="ep-inline-note">{error}</p>}
    {loading ? <div className="ep-loading">Loading topic materials…</div> : !topic ? <div className="ep-empty"><h2>Topic not found</h2><Link href={`/exam-prep/${examSlug}/syllabus`}>Return to syllabus</Link></div> : <div className="ep-material-layout">
      <div className="ep-material-main">
        {lessons.length ? <>
          {lessons.map((lesson) => <section className="ep-lesson-group" key={lesson.id}>
            <article className="ep-material-card"><span className="ep-eyebrow">{lesson.quality_status === "verified" ? "START FROM ZERO · VERIFIED LESSON" : "FOUNDATION NOTES · REVIEW PENDING"}</span><h2>{lesson.title}</h2><p>{lesson.summary}</p>{lesson.beginner_explanation && <div className="ep-reading-copy">{lesson.beginner_explanation}</div>}</article>
            {lesson.background_context && <article className="ep-material-card"><h3>Background and everyday example</h3><div className="ep-reading-copy">{lesson.background_context}</div></article>}
            {lesson.exam_relevance && <article className="ep-material-card"><h3>Why this matters in {exam.name}</h3><div className="ep-reading-copy">{lesson.exam_relevance}</div></article>}
            {sections.filter((section) => section.lesson_id === lesson.id).map((section) => <article className="ep-material-card" key={section.id}><span className="ep-eyebrow">{section.section_type.replaceAll("_", " ")}</span><h3>{section.heading}</h3><div className="ep-reading-copy">{section.content}</div></article>)}
            {lesson.key_takeaways?.length ? <article className="ep-material-card"><h3>Key takeaways</h3><ul>{lesson.key_takeaways.map((point, index) => <li key={index}>{point}</li>)}</ul></article> : null}
            {lesson.audio_script || lesson.transcript ? <article className="ep-material-card"><h3>Listen to this lesson</h3><p>Audio uses the Hindi voice available on your device or browser.</p><AudioControls script={lesson.audio_script || lesson.transcript || ""}/><details><summary>Read audio transcript</summary><div className="ep-reading-copy">{lesson.audio_script || lesson.transcript}</div></details></article> : null}
            {(lesson.source_name || lesson.source_url) && <article className="ep-material-card"><h3>Original source</h3>{lesson.source_name && <p>{lesson.source_name}</p>}{lesson.source_url && <a href={lesson.source_url} target="_blank" rel="noreferrer" className="ep-official-link">Open source <ExternalLink size={14}/></a>}</article>}
            {questions.filter((question) => question.lesson_id === lesson.id).length > 0 && <article className="ep-material-card"><span className="ep-eyebrow">TOPIC-WISE PRACTICE · ORIGINAL QUESTIONS</span><h3>{lesson.title}</h3><p>{questions.filter((question) => question.lesson_id === lesson.id).length} questions in this question type. Open the set when you are ready to practise; every question has four options and a worked explanation.</p><details className="ep-pyq-paper"><summary>Start practice · {questions.filter((question) => question.lesson_id === lesson.id).length} questions</summary>{questions.filter((question) => question.lesson_id === lesson.id).map((question, index) => <div className="ep-question" key={question.id}><b>{index + 1}. {question.question}</b><div className="ep-options">{(question.options || []).map((option, optionIndex) => <label key={optionIndex}><input type="radio" name={question.id} checked={answers[question.id] === optionIndex} onChange={() => { setAnswers((current) => ({ ...current, [question.id]: optionIndex })); setRevealed((current) => ({ ...current, [question.id]: false })); }}/>{String.fromCharCode(65 + optionIndex)}. {option}</label>)}</div><button className="ep-secondary-button" disabled={answers[question.id] === undefined} onClick={() => setRevealed((current) => ({ ...current, [question.id]: true }))}>Check answer</button>{revealed[question.id] && <p className="ep-answer-note">{answers[question.id] === question.correct_option ? "Correct." : `Correct answer: ${String.fromCharCode(65 + question.correct_option)}.`} {question.explanation} {question.why_others_wrong || ""}</p>}</div>)}</details></article>}
          </section>)}
        </> : <><article className="ep-material-card"><span className="ep-eyebrow">MATERIAL STATUS</span><h2>Study material is being prepared</h2><p>This topic is already mapped in the syllabus. Its beginner notes, source-checked lessons and practice questions will appear here after review. We will not show unverified content as finished material.</p>{topic.official_source_url && <a href={topic.official_source_url} target="_blank" rel="noreferrer" className="ep-official-link">Read official syllabus source <ExternalLink size={14}/></a>}</article>{examSlug === "bpsc-aedo" && <article className="ep-material-card"><span className="ep-eyebrow">STARTER STUDY ROADMAP</span><h3>How to prepare: {topic.topic}</h3><p>This is a practical checklist for the syllabus item “{topic.subtopic || topic.topic}” under {topic.subject}. It is a study aid, not a substitute for the full reviewed lesson.</p><ol><li>Read the exact syllabus line and list the key terms, definitions and subtopics you need to understand.</li><li>Build a one-page note with core concepts, important classifications, dates, formulas or provisions wherever relevant to this topic.</li><li>For Bihar-specific content, add the relevant districts, rivers, institutions, schemes or historical events and verify factual details against official sources.</li><li>Revise the note after studying the linked topic videos, then attempt MCQs once the answer-checked practice set is published.</li></ol>{topic.official_source_url && <a href={topic.official_source_url} target="_blank" rel="noreferrer" className="ep-official-link">Open the official syllabus reference <ExternalLink size={14}/></a>}</article>}<article className="ep-material-card"><span className="ep-eyebrow">EXAM PRACTICE</span><h3>Questions are being verified</h3><p>Topic-matched questions and detailed solutions will appear here after review.</p></article></>}
      </div>
      <aside className="ep-material-side"><div className="ep-material-card ep-topic-video-card"><span className="ep-eyebrow">TOPIC VIDEO COLLECTION</span><h3>Learn this topic in order</h3><p>Videos are ordered from foundational concepts to recent exam updates. Upload dates are shown wherever verified.</p>{topicVideos.length ? topicVideos.map((video, index) => <div className="ep-side-video" key={video.id}><div className="ep-video-order"><span>{String(index + 1).padStart(2, "0")}</span><span>{video.videoType === "current-update" ? "Recent update" : video.videoType === "exam-practice" ? "Exam practice" : video.videoType === "concept" ? "Concept lesson" : "Foundation"}</span></div><VideoEmbed id={video.id} title={video.title}/><b>{video.title}</b><small>{video.publisher}{video.publishedAt ? ` · Uploaded ${new Date(video.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}` : ""}{video.language ? ` · ${video.language}` : ""}</small><p>{video.description}</p>{video.coverage && <p className="ep-video-coverage-note"><b>Coverage check:</b> {video.coverage}</p>}<a href={video.sourceUrl} target="_blank" rel="noreferrer" className="ep-official-link">Open original video <ExternalLink size={13}/></a></div>) : <div className="ep-empty"><p>No reviewed lesson is assigned to this exact syllabus entry yet. Use this topic-specific search to find available videos while the reviewed collection is being filled.</p><a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${exam.name} ${topic.subject} ${topic.topic} complete lecture`)}`} target="_blank" rel="noreferrer" className="ep-official-link">Search videos for this exact topic <ExternalLink size={13}/></a><Link href={`/exam-prep/${examSlug}/videos`} className="ep-official-link">Browse all topic collections <ChevronRight size={14}/></Link></div>}</div></aside>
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

  const topicGroups = topics;

  return <PageShell examSlug={examSlug} current="Video library">
    <section className="ep-page-heading"><span className="ep-eyebrow">{exam.name} · TOPIC-WISE LEARNING</span><h1>Video library</h1><p>Choose a topic to view its linked videos, notes, audio and exam questions. Video links are not treated as complete syllabus coverage unless their coverage is explicitly verified.</p></section>
    {error && <p className="ep-inline-note">Some syllabus topics could not be loaded: {error}</p>}
    {loading ? <div className="ep-loading">Loading topic collections…</div> : <div className="ep-topic-video-library">
      {topicGroups.map((topic, index) => {
        const matches = videosForTopic(examSlug, topic);
        return <Link key={topic.id} href={`/exam-prep/${examSlug}/topic/${topic.id}`} className="ep-topic-video-row">
          <span className="ep-topic-number">{String(index + 1).padStart(2, "0")}</span>
          <span className="ep-topic-video-copy"><b>{topic.subject}: {topic.topic}</b><small>{topic.phase ? `${topic.phase} · ` : ""}{topic.subtopic}</small><em>{matches.length ? `${matches.length} linked video${matches.length === 1 ? "" : "s"} · coverage not certified` : "Topic-specific video search available"}</em></span>
          <span className="ep-topic-video-action">Open topic <ChevronRight size={15}/></span>
        </Link>;
      })}
    </div>}
    <p className="ep-video-disclaimer">Topic matching is based on syllabus keywords and does not prove full-topic coverage. Read each video’s coverage note; revision, MCQ and broad overview sessions are not substitutes for complete concept lessons.</p>
  </PageShell>;
}


type PyqQuestion = {
  id: string;
  question: string;
  options: string[] | null;
  correct_option: number | null;
  explanation: string | null;
  why_others_wrong: string | null;
  source_url: string | null;
  source_reference: string | null;
  exam_year: number | null;
  paper_code: string | null;
  provenance: string | null;
  answer_status: string | null;
};

export function PreviousYearPapersPage({ examSlug }: { examSlug: string }) {
  const exam = getExam(examSlug);
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [papers, setPapers] = useState<PyqQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!supabase || !exam) { setLoading(false); return; }
    let alive = true;
    supabase.from("rbi_gk_questions")
      .select("id,question,options,correct_option,explanation,why_others_wrong,source_url,source_reference,exam_year,paper_code,provenance,answer_status")
      .contains("exam_codes", [exam.code])
      .gte("exam_year", 2017)
      .order("exam_year", { ascending: false })
      .then(({ data, error }) => {
        if (!alive) return;
        if (error) setError(error.message);
        const verifiedPastPaperQuestions = ((data || []) as PyqQuestion[]).filter((item) =>
          item.exam_year !== null &&
          item.answer_status === "verified" &&
          /official|previous.year|past.paper|pyq/i.test(item.provenance || "")
        );
        setPapers(verifiedPastPaperQuestions);
        setLoading(false);
      });
    return () => { alive = false; };
  }, [supabase, exam]);

  if (!exam || !["rbi-grade-b", "nabard-grade-a", "sebi-grade-a", "bpsc-aedo"].includes(examSlug)) {
    return <PageShell examSlug={examSlug} current="Previous year papers"><div className="ep-empty"><h2>Folder not available</h2><Link href={`/exam-prep/${examSlug}`}>Return to exam library</Link></div></PageShell>;
  }

  const yearGroups = [...new Set(papers.map((paper) => paper.exam_year).filter((year): year is number => year !== null))];
  const sourceLibraries: Record<string, { name: string; url: string; coverage: string }[]> = {
    "rbi-grade-b": [
      { name: "Handwritten Notes — RBI Grade B papers with answers", url: "https://www.handwrittennotes.store/previous-year-papers/rbi-grade-b", coverage: "Free online memory-based papers with answer keys; available years vary." },
      { name: "Career Power — RBI Grade B previous papers", url: "https://www.careerpower.in/rbi-grade-b-previous-year-question-papers.html", coverage: "Phase I papers and selected solution PDFs, including recent cycles." },
      { name: "Adda247 — RBI Grade B papers and solutions", url: "https://www.adda247.com/jobs/rbi-grade-b-previous-year-question-papers/", coverage: "Year-wise Phase I paper PDFs and selected solutions." },
    ],
    "nabard-grade-a": [
      { name: "Career Power — NABARD Grade A previous papers", url: "https://www.careerpower.in/nabard-grade-a-previous-year-question-papers.html", coverage: "Memory-based papers across recent cycles, with English/Hindi options where available." },
      { name: "C4S Courses — NABARD Grade A papers 2021–2025", url: "https://c4scourses.in/nabard-grade-a/question-paper-pdf/", coverage: "Phase I and Phase II paper collections; memory-based reconstructions." },
    ],
    "sebi-grade-a": [
      { name: "ixamBee — SEBI Grade A memory-based papers", url: "https://www.ixambee.com/miscellaneous-pdf/sebi_gr_a_2024_phase_1_paper_1_previous_year_paper1722255216.pdf", coverage: "2024 Phase I paper with answers and explanations; PDF." },
      { name: "Adda247 — SEBI Grade A previous papers", url: "https://www.adda247.com/jobs/sebi-grade-a-previous-year-paper/", coverage: "Available Phase I papers from recent cycles, including memory-based sets." },
      { name: "Testbook — SEBI Grade A previous papers", url: "https://testbook.com/sebi-grade-a/previous-year-papers", coverage: "Memory-based papers and practice tests; access may vary by paper." },
    ],
    "bpsc-aedo": [
      { name: "BPSC — Advertisement No. 16/2026 (current controlling notification)", url: "https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/AEDO-Advt-No.-16-2026_BPSC-20261126-d39c5b.pdf", coverage: "Official revised syllabus and examination scheme. Use this notification as the authority for the current recruitment." },
      { name: "BPSC AEDO — April 2026 previous-paper collection (all available dates)", url: "https://www.adda247.com/exams/bihar/bpsc-aedo-previous-year-question-papers/", coverage: "Index of the earlier AEDO cycle papers: General Studies, General Aptitude and General Language across April 2026 dates. These belong to cancelled Advertisement 87/2025 and are practice references for the new cycle, not a guarantee of its pattern." },
      { name: "14 April 2026 — General Studies Paper (English PDF)", url: "https://www.adda247.com/jobs/wp-content/uploads/sites/22/2026/04/15123844/BPSC-AEDO-Paper-2-GS-Question-Paper-14-April-2026-English-2.pdf", coverage: "Full paper PDF from the earlier recruitment cycle. Use for topic and question-style analysis; independently verify answers." },
      { name: "14 April 2026 — General Studies Paper (alternate PDF copy)", url: "https://www.careerpower.in/blog/wp-content/uploads/2026/04/14165943/BPSC-AEDO-Paper-2-GS-Question-Paper-14-April-2026.pdf", coverage: "Full paper copy with readable question text; earlier Advertisement 87/2025 cycle." },
      { name: "15 April 2026 — General Aptitude Paper (English PDF)", url: "https://www.adda247.com/jobs/wp-content/uploads/sites/22/2026/04/15123944/BPSC-AEDO-Paper-3-General-Aptitude-Question-Paper-15-April-2026-English-exam.pdf", coverage: "Full General Aptitude paper PDF. Useful for arithmetic and reasoning question styles; earlier Advertisement 87/2025 cycle." },
      { name: "17 April 2026 — General Studies Paper (Hindi PDF)", url: "https://www.adda247.com/jobs/wp-content/uploads/sites/22/2026/04/23160716/BPSC-AEDO-GS-Paper-Phase-II-17-April-2026-Hindi.pdf", coverage: "General Studies paper PDF from the earlier recruitment cycle." },
      { name: "20 April 2026 — General Studies Paper (English PDF)", url: "https://www.adda247.com/jobs/wp-content/uploads/2026/05/02151457/BPSC-AEDO-GS-Paper-2-Held-on-20-April-2026-English-exam.pdf", coverage: "General Studies paper PDF from the earlier recruitment cycle." },
      { name: "BPSC — Official examination calendar", url: "https://bpsc.bihar.gov.in/exam-calendar/", coverage: "Official schedule updates; check for revised dates and notices." },
    ],
  };
  const sourceList = sourceLibraries[examSlug] || [];
  const pyqVideos: Record<string, { id: string; title: string; coverage: string; year: string; publisher: string }[]> = {
    "rbi-grade-b": [
      { id: "DSM0_V_mfdQ", title: "RBI Grade B Previous Year Question Papers — Phase I & II", coverage: "Introduces the complete solved-paper playlist for Quant, Reasoning, English, FM, ESI and Descriptive English.", year: "Multi-year playlist reference", publisher: "EduTap" },
      { id: "ibDPvTWEgiw", title: "RBI Grade B Quant PYQs 2021–2025", coverage: "Long-form, 7+ hour solution and analysis of Phase I Quant questions.", year: "2021–2025", publisher: "EduTap" },
      { id: "k_hKJRaPcpo", title: "RBI Grade B ESI solved PYQs", coverage: "Step-by-step solutions across ESI previous-year papers.", year: "2021–2024", publisher: "EduTap" },
      { id: "GLsCWgogXQI", title: "RBI Grade B Finance & Management 2021 solved paper", coverage: "Phase II FM paper with worked explanations.", year: "2021", publisher: "EduTap" },
      { id: "6rkQcHJM9oY", title: "RBI Grade B English solved PYQs", coverage: "English previous-year questions across multiple recent cycles.", year: "2021–2024", publisher: "EduTap" },
    ],
    "nabard-grade-a": [
      { id: "FA7MOGIZlX0", title: "NABARD Grade A 2017 solved paper — ARD", coverage: "Agriculture and Rural Development questions from the 2017 examination, with explanations.", year: "2017", publisher: "Agriculture & GK" },
      { id: "zkxwuynPhGA", title: "NABARD Grade A 2019 solved paper — ARD", coverage: "Agriculture and Rural Development questions from the 2019 examination, with explanations.", year: "2019", publisher: "Agriculture & GK" },
      { id: "MchH8x_1E6s", title: "NABARD Grade A 2020 Quant previous-year paper", coverage: "Quantitative Aptitude paper-solving session for the 2020 cycle.", year: "2020", publisher: "EduTap" },
      { id: "GLYKfVomaQw", title: "NABARD Grade A Phase I complete PYQ solution", coverage: "Complete Phase I previous-paper solution; check the video description for the included paper years.", year: "2023 & 2024", publisher: "EduTap" },
      { id: "KDUTQp-65RY", title: "NABARD Grade A Phase II complete PYQ solution", coverage: "Phase II previous-paper walkthrough covering the paper and subject sections.", year: "2023 & 2024", publisher: "EduTap" },
      { id: "TuIluf2a6VI", title: "NABARD Grade A ESI solved previous-year paper", coverage: "ESI Phase I previous-year questions with solutions.", year: "2023", publisher: "EduTap" },
      { id: "lY2UQAn_COY", title: "NABARD Grade A ARD previous-year paper", coverage: "ARD-specific previous-year question discussion.", year: "2023", publisher: "EduTap" },
      { id: "ocPJEc8mNj8", title: "NABARD Grade A ARD PYQs — Phase I", coverage: "ARD previous-year questions with trend analysis.", year: "2025", publisher: "EduTap" },
      { id: "bIhmV8C3b4k", title: "NABARD Grade A Decision Making solved PYQ", coverage: "Decision Making Phase I paper solution.", year: "2024", publisher: "EduTap" },
    ],
    "sebi-grade-a": [
      { id: "gmBpQgn7DG4", title: "SEBI Grade A previous-year paper — full session", coverage: "Previous-year paper walkthrough; confirm phase and stream details from the video before using it as a full-paper solution.", year: "Earlier cycle", publisher: "ixamBee" },
      { id: "T__CpwTb_f4", title: "SEBI Grade A Phase I Paper 2 — all 50 General questions", coverage: "All 50 memory-based General stream Paper 2 questions with full solutions.", year: "2022", publisher: "ixamBee" },
      { id: "iG4fcsomoBA", title: "SEBI Grade A 2022 Phase I Paper 1 & 2 solved", coverage: "Timestamped full session covering Quant, Reasoning, English and Paper 2 subjects including Finance, Company Law, Economics, Management, Commerce, Accounts and Costing.", year: "2022", publisher: "EduTap" },
      { id: "Kpdx_59CEBQ", title: "SEBI Grade A 2024 Phase I Paper 1 & 2 solved", coverage: "Timestamped full session covering Phase I Paper 1 and Paper 2 subject-wise solutions.", year: "2024", publisher: "EduTap" },
      { id: "MpGtaphUXac", title: "SEBI Grade A Phase II Paper 1 & 2 solved", coverage: "Previous-year Phase II Paper 1 and Paper 2 solution session.", year: "2022", publisher: "EduTap" },
      { id: "mzPCW4pSDVI", title: "SEBI Grade A Phase II Paper 1 & 2 solved", coverage: "Previous-year Phase II Paper 1 and Paper 2 solution session.", year: "2024", publisher: "EduTap" },
      { id: "Fp_712RBd5s", title: "SEBI Grade A Phase II Paper 2 solved", coverage: "Subject paper PYQ solution for the 2022 and 2024 cycles.", year: "2022 & 2024", publisher: "EduTap" },
    ],
    "bpsc-aedo": [
      { id: "csa_LLGlhbk", title: "BPSC AEDO 14 April 2026 General Studies Paper — Full Analysis", coverage: "Question-wise discussion of the earlier-cycle GS paper. Use to analyse subject breadth and question style; do not assume the same distribution in the new cycle.", year: "14 Apr 2026 · Earlier cycle", publisher: "Bihar Pariksha" },
      { id: "lHypsi6QDxM", title: "BPSC AEDO 2026 Science Paper Analysis — Physics, Chemistry and Biology", coverage: "Discussion of the science questions from the earlier-cycle paper, including concept explanations.", year: "14 Apr 2026 · Earlier cycle", publisher: "Bodhisattva IAS" },
      { id: "vqc-oPQ4Qe8", title: "BPSC AEDO 15 April 2026 General Aptitude — Full Solutions", coverage: "Question-wise solutions covering arithmetic and reasoning, including series, coding, non-verbal reasoning, ratios, percentages, interest and speed/work.", year: "15 Apr 2026 · Earlier cycle", publisher: "The Officer's Academy" },
    ],
  };
  const videoList = pyqVideos[examSlug] || [];

  return <PageShell examSlug={examSlug} current="Previous Year Papers">
    <section className="ep-page-heading">
      <span className="ep-eyebrow">{exam.name} · PRACTICE ARCHIVE</span>
      <h1>Previous Year Papers & Solutions</h1>
      <p>Work through authentic papers year by year. Each published question must be linked to its paper source and have a checked answer with an explanation.</p>
    </section>
    <article className="ep-material-card ep-pyq-guidance">
      <span className="ep-eyebrow">ARCHIVE COVERAGE</span>
      <h2>{examSlug === "bpsc-aedo" ? "AEDO-specific paper archive" : "2017–2026"}</h2>
      <p>{examSlug === "bpsc-aedo" ? "The available April 2026 AEDO papers belong to the earlier Advertisement 87/2025 recruitment cycle, which was cancelled before the current Advertisement 16/2026. They are included as previous-cycle practice papers for understanding question style and topic breadth, not as an official prediction of the new cycle. The current syllabus is governed by Advertisement 16/2026." : "We are building a 5–10 year archive. Original question papers, official answer keys where released, and independently checked explanations will be kept separate from model practice questions."}</p>
      <p><b>Important:</b> Memory-based questions will be clearly labelled. They will not be presented as official papers.</p>
    </article>
    <section className="ep-pyq-video-section">
      <div className="ep-section-title"><div><span className="ep-eyebrow">VIDEO SOLUTIONS</span><h2>Previous-year question paper videos</h2><p>Play the solved papers here. Videos are grouped by exam phase, subject and paper year.</p></div></div>
      <div className="ep-video-grid">{videoList.map((video) => <article className="ep-video-card" key={video.id}>
        <VideoEmbed id={video.id} title={video.title}/>
        <div><span className="ep-eyebrow">{video.publisher} · {video.year}</span><h2>{video.title}</h2><p>{video.coverage}</p><a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer">Open on YouTube <ExternalLink size={13}/></a></div>
      </article>)}</div>
      <p className="ep-video-disclaimer">The video archive currently has verified coverage for selected recent years, not every year from 2017 onward. Older years and missing subjects are marked as coverage gaps until a matching solution is found. Some papers are memory-based reconstructions.</p>
    </section>
    <section className="ep-pyq-sources">
      <div className="ep-section-title"><div><span className="ep-eyebrow">EXTERNAL PAPER COLLECTIONS</span><h2>Available papers and answer resources</h2><p>These are source libraries to help you start practising while the in-app question-by-question solutions are being verified.</p></div></div>
      <div className="ep-subject-list">{sourceList.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="ep-subject-row"><span className="ep-folder-icon"><FileText size={19}/></span><span><b>{source.name}</b><small>{source.coverage}</small></span><ExternalLink size={15}/></a>)}</div>
      <p className="ep-video-disclaimer">Most publicly circulated regulatory-exam papers are memory-based reconstructions, not official question papers. Check the year, phase, stream and answer explanations before relying on them.</p>
    </section>
    {error && <p className="ep-inline-note">The paper archive could not be loaded: {error}</p>}
    {loading ? <div className="ep-loading">Checking verified paper records…</div> : yearGroups.length ? <div className="ep-subject-list ep-pyq-years">
      {yearGroups.map((year) => {
        const yearPapers = papers.filter((paper) => paper.exam_year === year);
        const paperGroups = [...new Set(yearPapers.map((paper) => paper.paper_code || "Paper not specified"))];
        return <article className="ep-material-card" key={year}>
          <h2>{year}</h2>
          {paperGroups.map((paperCode) => <details className="ep-pyq-paper" key={paperCode}>
            <summary>{paperCode} · {yearPapers.filter((paper) => (paper.paper_code || "Paper not specified") === paperCode).length} verified questions</summary>
            {yearPapers.filter((paper) => (paper.paper_code || "Paper not specified") === paperCode).map((item, index) => <div className="ep-question" key={item.id}>
              <b>{index + 1}. {item.question}</b>
              {item.options?.length ? <ol type="A">{item.options.map((option, optionIndex) => <li key={optionIndex}>{option}</li>)}</ol> : null}
              <p><b>Answer:</b> {item.correct_option === null ? "See explanation" : String.fromCharCode(65 + item.correct_option)}</p>
              {item.explanation && <p>{item.explanation}</p>}
              {item.why_others_wrong && <p>{item.why_others_wrong}</p>}
              {item.source_url && <a href={item.source_url} target="_blank" rel="noreferrer" className="ep-official-link">Open paper/source <ExternalLink size={13}/></a>}{item.source_reference && <p>Source reference: {item.source_reference}</p>}
            </div>)}
          </details>)}
        </article>;
      })}
    </div> : <article className="ep-material-card">
      <span className="ep-eyebrow">PAPER COLLECTION IN PROGRESS</span>
      <h2>{examSlug === "bpsc-aedo" ? "No authenticated AEDO previous paper is available yet" : "No verified previous-year paper solutions published yet"}</h2>
      <p>{examSlug === "bpsc-aedo" ? "The library currently has no source-authenticated AEDO past-paper records. We will not substitute unrelated BPSC recruitment papers or generated practice questions and call them AEDO PYQs." : `The database currently does not contain authenticated 2017–2026 past-paper records for ${exam.name}. I have kept unverified and newly generated practice questions out of this archive so they are not mistaken for actual PYQs.`}</p>
      <p>When papers are added, they will appear here year-wise with paper/phase, source reference, answer key and detailed solution.</p>
    </article>}
    <p className="ep-video-disclaimer">Only source-attributed, answer-checked questions appear in this archive. Original practice sets remain separate.</p>
    <Link href={`/exam-prep/${examSlug}`} className="ep-official-link"><ArrowLeft size={14}/> Back to {exam.name}</Link>
  </PageShell>;
}
