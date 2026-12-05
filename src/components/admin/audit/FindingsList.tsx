import { cn } from "@/lib/utils";
import type { Finding, Severity } from "@/data/audit";

const MAX = 5;

const badge: Record<Severity, string> = {
  medium: "border-amber-200 bg-amber-50 text-amber-700",
  high: "border-rose-200 bg-rose-50 text-rose-700",
};

const label: Record<Severity, string> = { medium: "Medium", high: "High" };

export default function FindingsList({ findings }: { findings: Finding[] }) {
  const shown = findings.slice(0, MAX);

  return (
    <section className="rounded-2xl border border-line bg-white p-5">
      <h2 className="text-[14px] font-extrabold">Temuan audit terakhir</h2>

      <ul className="mt-4 space-y-3">
        {shown.map((f) => (
          <li key={f.id} className="rounded-xl border border-line p-3.5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] font-bold">{f.location}</p>
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-[10px] font-semibold",
                  badge[f.severity]
                )}
              >
                {label[f.severity]}
              </span>
            </div>
            <p className="mt-2 text-[10px] text-muted">{f.description}</p>
          </li>
        ))}
        {shown.length === 0 && (
          <li className="py-4 text-center text-[11px] text-slate-400">
            Belum ada temuan.
          </li>
        )}
      </ul>

      {findings.length > MAX && (
        <p className="mt-3 text-center text-[10px] text-slate-400">
          Menampilkan {MAX} dari {findings.length} temuan
        </p>
      )}
    </section>
  );
}