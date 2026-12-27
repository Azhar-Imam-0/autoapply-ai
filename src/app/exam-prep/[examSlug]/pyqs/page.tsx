import { PreviousYearPapersPage } from "@/components/exampath/Library";

export default function PreviousYearPapers({ params }: { params: { examSlug: string } }) {
  return <PreviousYearPapersPage examSlug={params.examSlug} />;
}
