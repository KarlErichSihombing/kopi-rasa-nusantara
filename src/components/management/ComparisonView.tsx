"use client";

import { useMemo, useState } from "react";
import { Filter, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import MultiLineChart from "./MultiLineChart";
import {
  branchPerformances,
  type ComparisonStatus,
} from "@/data/management";

const selectClass =
  "rounded-xl border border-line bg-white px-3 py-2 text-[11px] font-semibold outline-none focus:border-ink";

const statusBadge: Record<ComparisonStatus, { label: string; className: string }> = {
  "di-atas-target": {
    label: "Di atas target",
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
  "mendekati-target": {
    label: "Mendekati target",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
  "perlu-perhatian": {
    label: "Perlu perhatian",
    className: "border-rose-200 bg-rose-50 text-rose-700",
  },
};

export default function ComparisonView() {
  const [period, setPeriod] = useState("jan-mei-2025");
  const [segment, setSegment] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return branchPerformances;
    return branchPerformances.filter((b) =>
      b.name.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-4">
      <section className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-white p-4">
        <div className="flex items-center gap-2">
          <label htmlFor="cmp-period" className="text-[11px] text-muted">
            Periode analisis
          </label>
          <select
            id="cmp-period"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className={selectClass}
          >
            <option value="jan-mei-2025">Jan–Mei 2025</option>
            <option value="sep-des-2024">Sep–Des 2024</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="cmp-segment" className="text-[11px] text-muted">
            Segmen
          </label>
          <select
            id="cmp-segment"
            value={segment}
            onChange={(e) => setSegment(e.target.value)}
            className={selectClass}
          >
            <option value="all">Semua pelanggan</option>
            <option value="wfc">Pelanggan WFC</option>
            <option value="regular">Reguler</option>
          </select>
        </div>

        <button
          type="button"
          className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2 text-[11px] font-semibold transition hover:bg-slate-50"
        >
          <Filter className="size-3.5" />
          Terapkan
        </button>
      </section>

      <section className="rounded-2xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[14px] font-bold">Matriks perbandingan cabang</h2>
            <p className="mt-0.5 text-[10px] text-slate-400">
              Indikator utama MOV pada periode yang sama
            </p>
          </div>

          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari..."
              aria-label="Cari cabang"
              className="w-full rounded-xl border border-line bg-white py-2 pl-8 pr-3 text-[11px] outline-none focus:border-ink"
            />
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-[11px]">
            <thead>
              <tr className="border-b border-line text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                <th className="py-2.5 pr-4">Cabang</th>
                <th className="px-4 py-2.5">RPR90</th>
                <th className="px-4 py-2.5">Dwell Time</th>
                <th className="px-4 py-2.5">Feedback Score</th>
                <th className="px-4 py-2.5">Pelanggan (n)</th>
                <th className="py-2.5 pl-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((b) => {
                const badge = statusBadge[b.comparisonStatus];
                return (
                  <tr key={b.slug} className="hover:bg-slate-50/70">
                    <td className="py-3.5 pr-4 font-bold">{b.name}</td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {b.rpr90.toFixed(1).replace(".", ",")}%
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {b.dwellTime} min
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {b.feedbackScore.toFixed(1).replace(".", ",")} / 5
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {b.customersN}
                    </td>
                    <td className="py-3.5 pl-4">
                      <span
                        className={cn(
                          "inline-block rounded-full border px-2.5 py-0.5 text-[9px] font-semibold",
                          badge.className
                        )}
                      >
                        {badge.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid gap-4 xl:grid-cols-[1.7fr_1fr]">
        <section className="rounded-2xl border border-line bg-white p-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="text-[14px] font-bold">
                Perkembangan performa cabang
              </h2>
              <p className="mt-0.5 text-[10px] text-slate-400">
                RPR90 · Jan–Mei 2025
              </p>
            </div>
            <div className="flex items-center gap-3 text-[10px] text-slate-500">
              <span>Malang</span>
              <span>Surabaya</span>
              <span>Batu</span>
            </div>
          </div>

          <div className="mt-5">
            <MultiLineChart
              ariaLabel="Grafik perkembangan RPR90 cabang Malang, Surabaya, dan Batu"
              heightClass="h-52"
              series={[
                {
                  label: "Batu",
                  values: branchPerformances[2].seriesRpr90,
                  strokeClass: "stroke-slate-300",
                },
                {
                  label: "Surabaya",
                  values: branchPerformances[1].seriesRpr90,
                  strokeClass: "stroke-slate-500",
                },
                {
                  label: "Malang",
                  values: branchPerformances[0].seriesRpr90,
                  strokeClass: "stroke-slate-900",
                },
              ]}
            />
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="text-[14px] font-bold">Insight perbandingan</h2>
          <div className="mt-4 space-y-3">
            {branchPerformances.map((b) => {
              const badge = statusBadge[b.comparisonStatus];
              return (
                <div
                  key={b.slug}
                  className="rounded-xl border border-line bg-white p-4"
                >
                  <span
                    className={cn(
                      "inline-block rounded-full border px-2.5 py-0.5 text-[9px] font-semibold",
                      badge.className
                    )}
                  >
                    {b.name}
                  </span>
                  <p className="mt-2.5 text-[11px] leading-relaxed text-slate-500">
                    {b.insight}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
