type Props = {
  icon: React.ReactNode;
  value: string;
  label: string;
  sub: string;
};

export default function StatCard({ icon, value, label, sub }: Props) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <div className="grid size-9 place-items-center rounded-xl bg-slate-100 text-ink">
        {icon}
      </div>
      <p className="mt-5 text-[24px] font-extrabold leading-none">{value}</p>
      <p className="mt-2 text-[11px] font-semibold">{label}</p>
      <p className="mt-1 text-[9px] text-slate-400">{sub}</p>
    </div>
  );
}