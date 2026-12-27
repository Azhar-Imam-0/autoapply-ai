import { SubjectTopicsPage } from "@/components/exampath/Library";
export default function SubjectPage({ params }: { params: { examSlug: string; subjectSlug: string } }) { return <SubjectTopicsPage examSlug={params.examSlug} subjectSlug={params.subjectSlug}/>; }
