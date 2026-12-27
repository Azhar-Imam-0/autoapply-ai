import { ExamVideosPage } from "@/components/exampath/Library";
export default function ExamVideos({ params }: { params: { examSlug: string } }) { return <ExamVideosPage examSlug={params.examSlug}/>; }
