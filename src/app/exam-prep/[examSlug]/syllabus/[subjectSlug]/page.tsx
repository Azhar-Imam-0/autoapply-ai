import { SubjectTopicsPage } from "@/components/exampath/Library";

type StudyPhase = "phase-1" | "phase-2" | "online-exam";

export default function SubjectPage({ params, searchParams }: { params: { examSlug: string; subjectSlug: string }; searchParams?: { phase?: string } }) {
  const raw = searchParams?.phase;
  const phase: StudyPhase | undefined = raw === "phase-1" || raw === "phase-2" || raw === "online-exam" ? raw : undefined;
  return <SubjectTopicsPage examSlug={params.examSlug} subjectSlug={params.subjectSlug} phase={phase}/>;
}
