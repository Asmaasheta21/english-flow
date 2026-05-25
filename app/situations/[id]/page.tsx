import SituationDetailClient from "./SituationDetailClient";
import situations from "../../data/situations";

export function generateStaticParams() {
  return situations.map((s) => ({ id: String(s.id) }));
}

export default function SituationDetailPage({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  return <SituationDetailClient id={id} />;
}
