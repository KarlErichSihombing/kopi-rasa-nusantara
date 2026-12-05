"use client";

import { useState } from "react";
import { Download, Eye } from "lucide-react";
import MultiLineChart from "./MultiLineChart";
import {
  evaluationBeforeAfter,
  evaluationMovTrend,
  evaluationSummary,
  weeklyTrendLabels,
} from "@/data/management";

const selectClass =
  "rounded-xl border border-line bg-white px-3 py-2 text-[11px] font-semibold outline-none focus:border-ink";

const evalKpis = [
  { label: "RPR90", value: "43,7%", delta: "+5,9 pt" },
  { label: "Dwell Time", value: "72 min", delta: "+19 min" },
  { label: "Feedback Score", value: "4,6 / 5", delta: "+0,4" },
  { label: "Tindakan Selesai", value: "73%", delta: "+31 pt" },
];

export default function EvaluationView() {
  const [period, setPeriod] = useState("jan-mei-2025");
  const [scope, setScope] = useState("all");

  return (
    <div className="space-y-4">
      <section className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="eval-period" className="text-[11px] text-muted">
              Periode laporan
            </label>
            <select
              id="eval-period"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className={selectClass}
            >
              <option value="jan-mei-2025">Jan–Mei 2025</option>
              <option value="sep-des-2024">Sep–Des 2024</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="eval-scope" className="text-[11px] text-muted">
              Cakupan
            </label>
            <select
              id="eval-scope"
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className={selectClass}
            >
              <option value="all">Seluruh cabang</option>
              <option value="malang">Cabang Malang</option>
              <option value="surabaya">Cabang Surabaya</option>
              <option value="batu">Cabang Batu</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2 text-[11px] font-semibold transition hover:bg-slate-50"
          >
            <Eye className="size-3.5" />
            Preview laporan
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-xl bg-ink px-4 py-2 text-[11px] font-semibold text-white transition hover:bg-ink-soft"
          >
            <Download className="size-3.5" />
            Ekspor PDF
          </button>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {evalKpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border border-line bg-white p-5"
          >
            <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              {kpi.label}
            </p>
            <p className="mt-2.5 text-[26px] font-extrabold leading-none">
              {kpi.value}
            </p>
            <span className="mt-3 inline-block rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[9px] font-bold text-emerald-700">
              {kpi.delta}
            </span>
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_1.45fr]">
        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="text-[14px] font-bold">
            Sebelum vs sesudah perbaikan
          </h2>

          <div className="mt-4 space-y-4">
            {evaluationBeforeAfter.map((row) => (
              <div key={row.label}>
                <p className="text-[11px] font-semibold">{row.label}</p>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-line bg-slate-50 p-3">
                    <p className="text-[9px] text-slate-400">Sebelum</p>
                    <p className="mt-1 text-[16px] font-extrabold">
                      {row.before}
                    </p>
                  </div>
                  <div className="rounded-xl bg-ink p-3 text-white">
                    <p className="text-[9px] text-slate-300">Sesudah</p>
                    <p className="mt-1 text-[16px] font-extrabold">
                      {row.after}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col rounded-2xl border border-line bg-white p-5">
          <div>
            <h2 className="text-[14px] font-bold">Perkembangan performa MOV</h2>
            <p className="mt-0.5 text-[10px] text-slate-400">
              Indeks gabungan · baseline = 100
            </p>
          </div>

          <div className="my-auto pt-6">
            <MultiLineChart
              ariaLabel="Grafik perkembangan performa MOV terhadap baseline"
              labels={weeklyTrendLabels}
              heightClass="h-56"
              series={[
                {
                  label: "Baseline",
                  values: evaluationMovTrend.indexBaseline,
                  strokeClass: "stroke-slate-400",
                },
                {
                  label: "Performa MOV",
                  values: evaluationMovTrend.indexPrimary,
                  strokeClass: "stroke-slate-900",
                },
              ]}
            />
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-[14px] font-bold">Hasil evaluasi MOV</h2>
            <p className="mt-0.5 text-[10px] text-slate-400">
              Kesimpulan untuk pengambilan keputusan
            </p>
          </div>

          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[10px] font-semibold text-emerald-700">
            KPI meningkat
          </span>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div className="rounded-xl border border-line bg-white p-4">
            <p className="text-[11px] font-bold">Pencapaian</p>
            <p className="mt-1.5 text-[10px] leading-relaxed text-slate-500">
              {evaluationSummary.pencapaian}
            </p>
          </div>

          <div className="rounded-xl border border-line bg-white p-4">
            <p className="text-[11px] font-bold">Kesenjangan</p>
            <p className="mt-1.5 text-[10px] leading-relaxed text-slate-500">
              {evaluationSummary.kesenjangan}
            </p>
          </div>

          <div className="rounded-xl border border-line bg-white p-4">
            <p className="text-[11px] font-bold">Rekomendasi</p>
            <p className="mt-1.5 text-[10px] leading-relaxed text-slate-500">
              {evaluationSummary.rekomendasi}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
