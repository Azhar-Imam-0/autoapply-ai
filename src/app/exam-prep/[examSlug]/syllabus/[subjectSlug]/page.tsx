import { SubjectTopicsPage } from "@/components/exampath/Library";

type PhaseKey = "phase-1" | "phase-2";

export default function SubjectPage({ params, searchParams }: { params: { examSlug: string; subjectSlug: string }; searchParams?: { phase?: string } }) {
  const phase = searchParams?.phase;
  const selectedPhase: PhaseKey | undefined = phase === "phase-1" || phase === "phase-2" ? phase : undefined;
  return <SubjectTopicsPage examSlug={params.examSlug} subjectSlug={params.subjectSlug} phase={selectedPhase}/>;
}
