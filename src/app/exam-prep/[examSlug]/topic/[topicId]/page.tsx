import { TopicMaterialPage } from "@/components/exampath/Library";
export default function TopicPage({ params }: { params: { examSlug: string; topicId: string } }) { return <TopicMaterialPage examSlug={params.examSlug} topicId={params.topicId}/>; }
