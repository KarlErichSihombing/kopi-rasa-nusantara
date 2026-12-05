type Item = { label: string; value: string; percent: number };

export default function AmbienceSummary({ items }: { items: Item[] }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5">
      <h2 className="text-[14px] font-extrabold">Ringkasan ambience</h2>

      <div className="mt-5 space-y-5">
        {items.map((i) => (
          <div key={i.label}>
            <div className="flex justify-between text-[10px] text-slate-600">
              <span>{i.label}</span>
              <span className="font-bold text-ink">{i.value}</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-slate-700"
                style={{ width: `${i.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}