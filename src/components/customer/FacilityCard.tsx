type Props = { label: string; value: string };

export default function FacilityCard({ label, value }: Props) {
  return (
    <div className="rounded-xl border border-line bg-white px-3.5 py-3">
      <p className="text-[10px] text-slate-400">{label}</p>
      <p className="mt-1 text-[12px] font-bold">{value}</p>
    </div>
  );
}