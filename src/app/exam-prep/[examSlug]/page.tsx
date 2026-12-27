import { ExamFolderPage } from "@/components/exampath/Library";
export default function ExamPage({ params }: { params: { examSlug: string } }) { return <ExamFolderPage examSlug={params.examSlug}/>; }
