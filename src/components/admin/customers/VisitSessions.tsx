import { cn } from "@/lib/utils";
import type { Customer, VisitSession } from "@/data/customers";

export default function VisitSessions({
  rows,
  customers,
}: {
  rows: VisitSession[];
  customers: Customer[];
}) {
  return (
    <table className="w-full text-left">
      <thead>
        <tr className="border-y border-line bg-slate-50/60 text-[9px] uppercase tracking-[0.15em] text-slate-400">
          <th className="px-5 py-3 font-semibold">Sesi</th>
          <th className="py-3 font-semibold">Pelanggan</th>
          <th className="py-3 font-semibold">Meja</th>
          <th className="py-3 font-semibold">Tanggal</th>
          <th className="py-3 font-semibold">Durasi</th>
          <th className="px-5 py-3 font-semibold">Status</th>
        </tr>
      </thead>
      <tbody className="text-[11px]">
        {rows.map((s) => {
          const c = customers.find((x) => x.id === s.customerId);
          return (
            <tr key={s.id} className="border-b border-line last:border-0">
              <td className="px-5 py-4 font-bold">{s.id}</td>
              <td className="py-4 text-slate-600">{c?.name ?? "-"}</td>
              <td className="py-4 text-slate-500">{s.table}</td>
              <td className="py-4 text-slate-500">{s.date}</td>
              <td className="py-4 text-slate-500">{s.durationMin} min</td>
              <td className="px-5 py-4">
                <span
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-[10px] font-semibold",
                    s.status === "berjalan"
                      ? "border-sky-200 bg-sky-50 text-sky-700"
                      : "border-slate-200 bg-slate-50 text-slate-600"
                  )}
                >
                  {s.status === "berjalan" ? "Berjalan" : "Selesai"}
                </span>
              </td>
            </tr>
          );
        })}
        {rows.length === 0 && (
          <tr>
            <td colSpan={6} className="px-5 py-10 text-center text-slate-400">
              Tidak ada sesi kunjungan yang cocok.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}