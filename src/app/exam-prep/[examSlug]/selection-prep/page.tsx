import { SelectionPreparationPage } from "@/components/exampath/SelectionPreparation";

export default function SelectionPrepPage({ params }: { params: { examSlug: string } }) {
  return <SelectionPreparationPage examSlug={params.examSlug}/>;
}
