import { SyllabusFolderPage } from "@/components/exampath/Library";
export default function SyllabusPage({ params }: { params: { examSlug: string } }) { return <SyllabusFolderPage examSlug={params.examSlug}/>; }
