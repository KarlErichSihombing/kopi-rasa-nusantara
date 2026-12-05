"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Activity, ActivityStatus } from "@/data/dashboard";

const badge: Record<ActivityStatus, string> = {
  review: "border-amber-200 bg-amber-50 text-amber-700",
  valid: "border-emerald-200 bg-emerald-50 text-emerald-700",
  info: "border-slate-200 bg-slate-50 text-slate-600",
  temuan: "border-rose-200 bg-rose-50 text-rose-700",
};

export default function ActivityTable({ rows }: { rows: Activity[] }) {
  const [query, setQuery] = useState("");

  const filtered = rows.filter((r) =>
    `${r.title} ${r.ref} ${r.statusLabel}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <section className="rounded-2xl border border-line bg-white">
      <div className="flex items-start justify-between gap-4 p-5">
        <div>
          <h2 className="text-[14px] font-extrabold">Aktivitas operasional terbaru</h2>
          <p className="mt-1 text-[10px] text-slate-400">
            Kunjungan, transaksi, feedback, dan audit hari ini
          </p>
        </div>
        <div className="relative w-48">
          <Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari..."
            className="w-full rounded-xl border border-line py-2 pl-9 pr-3 text-[11px] outline-none focus:border-ink"
          />
        </div>
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="border-y border-line bg-slate-50/60 text-[9px] uppercase tracking-[0.15em] text-slate-400">
            <th className="px-5 py-3 font-semibold">Waktu</th>
            <th className="py-3 font-semibold">Aktivitas</th>
            <th className="py-3 font-semibold">Referensi</th>
            <th className="px-5 py-3 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody className="text-[11px]">
          {filtered.map((r) => (
            <tr key={`${r.time}-${r.ref}`} className="border-b border-line last:border-0">
              <td className="px-5 py-4 font-bold">{r.time}</td>
              <td className="py-4 text-slate-600">{r.title}</td>
              <td className="py-4 text-slate-500">{r.ref}</td>
              <td className="px-5 py-4">
                <span
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-[10px] font-semibold",
                    badge[r.status]
                  )}
                >
                  {r.statusLabel}
                </span>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr>
              <td colSpan={4} className="px-5 py-8 text-center text-slate-400">
                Tidak ada aktivitas yang cocok.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}