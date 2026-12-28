import { SyllabusFolderPage } from "@/components/exampath/Library";

type PhaseKey = "phase-1" | "phase-2";

export default function SyllabusPage({ params, searchParams }: { params: { examSlug: string }; searchParams?: { phase?: string } }) {
  const phase = searchParams?.phase;
  const selectedPhase: PhaseKey | undefined = phase === "phase-1" || phase === "phase-2" ? phase : undefined;
  return <SyllabusFolderPage examSlug={params.examSlug} phase={selectedPhase}/>;
}
