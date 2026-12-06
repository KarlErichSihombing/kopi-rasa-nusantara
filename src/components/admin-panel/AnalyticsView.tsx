"use client";

import { useMemo, useState } from "react";
import {
  FileText,
  Filter,
  MessageSquare,
  Search,
  Smile,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import MultiLineChart from "@/components/management/MultiLineChart";
import {
  formatShortDateTime,
  type BranchFilter,
  type FeedbackRowStatus,
  type PeriodFilter,
} from "@/lib/sheets-analytics";
import { branchOptions, periodOptions, useAdminBranch } from "./BranchContext";

const selectClass =
  "rounded-xl border border-line bg-white px-3 py-2 text-[11px] font-semibold outline-none focus:border-ink";

const statusStyle: Record<FeedbackRowStatus, string> = {
  Prioritas: "border-rose-200 bg-rose-50 text-rose-700",
  "Perlu review": "border-amber-200 bg-amber-50 text-amber-700",
  Dicatat: "border-slate-200 bg-slate-50 text-slate-600",
};

export default function AnalyticsView() {
  const { branch, period, setFilters, data, loading, refresh } = useAdminBranch();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredResponses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (data?.responses ?? []).filter((r) => {
      if (category !== "all" && r.category !== category) {
        return false;
      }
      if (!q) return true;
      return `${r.id} ${r.branch} ${r.tableLabel} ${r.category} ${r.displayComment} ${r.status}`
        .toLowerCase()
        .includes(q);
    });
  }, [data?.responses, category, query]);

  const selected = (data?.responses ?? []).find((r) => r.id === selectedId);

  return (
    <div className="space-y-4">
      <section className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="an-branch" className="text-[11px] text-muted">
              Cabang
            </label>
            <select
              id="an-branch"
              value={branch}
              onChange={(e) =>
                setFilters(e.target.value as BranchFilter, period)
              }
              className={selectClass}
            >
              {branchOptions.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="an-period" className="text-[11px] text-muted">
              Periode
            </label>
            <select
              id="an-period"
              value={period}
              onChange={(e) =>
                setFilters(branch, e.target.value as PeriodFilter)
              }
              className={selectClass}
            >
              {periodOptions.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="an-cat" className="text-[11px] text-muted">
              Kategori
            </label>
            <select
              id="an-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={selectClass}
            >
              <option value="all">Semua kategori</option>
              <option value="Pencahayaan">Pencahayaan</option>
              <option value="Kebisingan">Kebisingan</option>
              <option value="Kenyamanan Meja">Kenyamanan Meja</option>
              <option value="Fasilitas">Fasilitas</option>
              <option value="Kebersihan">Kebersihan</option>
              <option value="Umum">Umum</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void refresh()}
          className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2 text-[11px] font-semibold transition hover:bg-slate-50"
        >
          <Filter className="size-3.5" />
          Terapkan filter
        </button>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-start justify-between">
            <div className="grid size-9 place-items-center rounded-xl bg-slate-100 text-ink">
              <FileText className="size-4" />
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[9px] font-bold text-emerald-700">
              {data?.completenessPct ?? 0}% lengkap
            </span>
          </div>
          <p className="mt-5 text-[24px] font-extrabold leading-none">
            {loading ? "..." : (data?.totalResponses ?? 0)}
          </p>
          <p className="mt-2 text-[11px] text-muted">Total Respons</p>
        </div>

        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-start justify-between">
            <div className="grid size-9 place-items-center rounded-xl bg-slate-100 text-ink">
              <TrendingUp className="size-4" />
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[9px] font-bold text-emerald-700">
              Skala 1–5
            </span>
          </div>
          <p className="mt-5 text-[24px] font-extrabold leading-none">
            {data?.avgSatisfaction !== null && data?.avgSatisfaction !== undefined
              ? `${data.avgSatisfaction.toFixed(2).replace(".", ",")} / 5`
              : "—"}
          </p>
          <p className="mt-2 text-[11px] text-muted">Rata-rata Rating</p>
        </div>

        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-start justify-between">
            <div className="grid size-9 place-items-center rounded-xl bg-slate-100 text-ink">
              <MessageSquare className="size-4" />
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[9px] font-bold text-emerald-700">
              {data?.bestCategory.score !== null &&
              data?.bestCategory.score !== undefined
                ? `${data.bestCategory.score.toFixed(2).replace(".", ",")} / 5`
                : "—"}
            </span>
          </div>
          <p className="mt-5 text-[22px] font-extrabold leading-none">
            {data?.bestCategory.name ?? "—"}
          </p>
          <p className="mt-2 text-[11px] text-muted">Kategori Terbaik</p>
        </div>

        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-start justify-between">
            <div className="grid size-9 place-items-center rounded-xl bg-slate-100 text-ink">
              <Smile className="size-4" />
            </div>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[9px] font-bold text-amber-700">
              {data?.lowestCategory.score !== null &&
              data?.lowestCategory.score !== undefined
                ? `${data.lowestCategory.score.toFixed(2).replace(".", ",")} / 5`
                : "—"}
            </span>
          </div>
          <p className="mt-5 text-[22px] font-extrabold leading-none">
            {data?.lowestCategory.name ?? "—"}
          </p>
          <p className="mt-2 text-[11px] text-muted">Kategori Terendah</p>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_1.45fr]">
        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="text-[14px] font-bold">Distribusi rating</h2>
          <p className="mt-0.5 text-[10px] text-slate-400">
            Seluruh respons valid
          </p>

          <div className="mt-5 space-y-4">
            {(data?.ratingDistribution ?? []).map((row) => (
              <div key={row.stars}>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-600">{row.stars} bintang</span>
                  <span className="font-bold">
                    {row.count} · {row.pct}%
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-ink"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col rounded-2xl border border-line bg-white p-5">
          <div>
            <h2 className="text-[14px] font-bold">Tren respons survei</h2>
            <p className="mt-0.5 text-[10px] text-slate-400">
              Volume respons dan pergerakan rating mingguan
            </p>
          </div>

          <div className="my-auto pt-6">
            {data && data.trendResponses.length >= 2 ? (
              <MultiLineChart
                ariaLabel="Grafik volume respons dan pergerakan rating mingguan"
                labels={data.trendWeeks}
                heightClass="h-48"
                series={[
                  {
                    label: "Rating",
                    values: data.trendRatings,
                    strokeClass: "stroke-slate-400",
                  },
                  {
                    label: "Respons",
                    values: data.trendResponses,
                    strokeClass: "stroke-slate-900",
                  },
                ]}
              />
            ) : (
              <div className="grid h-48 place-items-center rounded-xl border border-dashed border-line text-[11px] text-slate-400">
                Menunggu minimal 2 minggu data untuk menampilkan grafik tren.
              </div>
            )}
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-[14px] font-bold">
              Perbandingan kategori ambience
            </h2>
            <p className="mt-0.5 text-[10px] text-slate-400">
              Skala penilaian 1–5
            </p>
          </div>
          {data?.lowestCategory.score !== null && data?.lowestCategory && (
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[9px] font-semibold text-amber-700">
              {data.lowestCategory.name} perlu perhatian
            </span>
          )}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {(data?.ambienceCategories ?? []).map((c) => {
            const score = c.score ?? 0;
            const isLow = c.score !== null && c.score < 4;
            return (
              <div
                key={c.label}
                className="rounded-xl border border-line bg-white p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold">{c.label}</p>
                  <p className="text-[14px] font-extrabold">
                    {c.score !== null ? c.score.toFixed(1) : "—"}
                  </p>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={cn(
                      "h-full rounded-full",
                      isLow ? "bg-amber-500" : "bg-ink"
                    )}
                    style={{ width: `${(score / 5) * 100}%` }}
                  />
                </div>
                <p className="mt-2.5 text-[9px] text-slate-400">{c.note}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[14px] font-bold">Respons survei</h2>
            <p className="mt-0.5 text-[10px] text-slate-400">
              {filteredResponses.length} respons · terbaru lebih dahulu
            </p>
          </div>

          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari..."
              aria-label="Cari respons survei"
              className="w-full rounded-xl border border-line bg-white py-2 pl-8 pr-3 text-[11px] outline-none focus:border-ink"
            />
          </div>
        </div>

        {selected && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-slate-50 px-4 py-3 text-[11px]">
            <div className="space-y-0.5">
              <p>
                <strong>{selected.id}</strong> ({selected.branch} ·{" "}
                {selected.tableLabel} · {selected.purpose}) — Cahaya:{" "}
                {selected.lighting}, Suara: {selected.noise}, Meja:{" "}
                {selected.desk}, Fasilitas: {selected.facility}, Umum:{" "}
                {selected.overall}
              </p>
              <p className="text-slate-600">
                Ketidaknyamanan: {selected.discomfort} | Kendala:{" "}
                {selected.complaint || "-"} | Saran:{" "}
                {selected.suggestion || "-"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="text-[10px] font-semibold text-slate-500 hover:text-ink"
            >
              Tutup
            </button>
          </div>
        )}

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-[11px]">
            <thead>
              <tr className="border-b border-line text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                <th className="py-2.5 pr-4">ID</th>
                <th className="px-4 py-2.5">Waktu</th>
                <th className="px-4 py-2.5">Cabang</th>
                <th className="px-4 py-2.5">Meja</th>
                <th className="px-4 py-2.5">Kategori</th>
                <th className="px-4 py-2.5">Rating</th>
                <th className="px-4 py-2.5">Komentar</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="py-2.5 pl-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredResponses.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="py-8 text-center text-[11px] text-slate-400"
                  >
                    Belum ada respons survei pada filter terpilih.
                  </td>
                </tr>
              ) : (
                filteredResponses.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 pr-4 font-bold">{r.id}</td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {formatShortDateTime(
                        r.date ? new Date(r.date) : null,
                        r.timestampRaw
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{r.branch}</td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {r.tableLabel}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{r.category}</td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {r.overall} / 5
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {r.displayComment}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={cn(
                          "inline-block rounded-full border px-2.5 py-0.5 text-[9px] font-semibold",
                          statusStyle[r.status]
                        )}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="py-3.5 pl-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedId(r.id)}
                        className="font-bold text-ink hover:underline"
                      >
                        Buka
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
