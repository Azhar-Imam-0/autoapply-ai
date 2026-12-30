import { SyllabusFolderPage } from "@/components/exampath/Library";

type StudyPhase = "phase-1" | "phase-2" | "paper-1" | "paper-2" | "paper-3";

export default function SyllabusPage({ params, searchParams }: { params: { examSlug: string }; searchParams?: { phase?: string; track?: string } }) {
  const raw = searchParams?.phase;
  const phase: StudyPhase | undefined = raw === "phase-1" || raw === "phase-2" || raw === "paper-1" || raw === "paper-2" || raw === "paper-3" ? raw : undefined;
  return <SyllabusFolderPage examSlug={params.examSlug} phase={phase} track={searchParams?.track === "static" ? "static" : undefined}/>;
}
