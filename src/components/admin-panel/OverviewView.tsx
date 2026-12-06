"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  FileText,
  Filter,
  Search,
  Smile,
  TrendingUp,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";
import MultiLineChart from "@/components/management/MultiLineChart";
import {
  adminBranchesList,
  type AdminBranchSlug,
  type FeedbackRowStatus,
} from "@/data/admin-panel";
import { useAdminBranch } from "./BranchContext";

const selectClass =
  "rounded-xl border border-line bg-white px-3 py-2 text-[11px] font-semibold outline-none focus:border-ink";

const statusStyle: Record<FeedbackRowStatus, string> = {
  Prioritas: "border-rose-200 bg-rose-50 text-rose-700",
  "Perlu review": "border-amber-200 bg-amber-50 text-amber-700",
  Dicatat: "border-slate-200 bg-slate-50 text-slate-600",
};

export default function OverviewView() {
  const { branch, setBranch, data } = useAdminBranch();
  const [pendingBranch, setPendingBranch] = useState<AdminBranchSlug>(branch);
  const [period, setPeriod] = useState("30d");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const priorityTables = useMemo(
    () =>
      data.tables
        .filter((t) => t.priority === "High")
        .sort((a, b) => a.score - b.score),
    [data.tables]
  );

  const fourCategories = useMemo(
    () => data.ambienceCategories.slice(0, 4),
    [data.ambienceCategories]
  );

  const filteredResponses = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = data.responses.slice(0, 3);
    if (!q) return list;
    return data.responses.filter((r) =>
      `${r.table} ${r.category} ${r.comment} ${r.status}`
        .toLowerCase()
        .includes(q)
    );
  }, [data.responses, query]);

  const selectedResponse = data.responses.find((r) => r.id === selectedId);

  return (
    <div className="space-y-4">
      <section className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="ov-branch" className="text-[11px] text-muted">
              Cabang
            </label>
            <select
              id="ov-branch"
              value={pendingBranch}
              onChange={(e) =>
                setPendingBranch(e.target.value as AdminBranchSlug)
              }
              className={selectClass}
            >
              {adminBranchesList.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="ov-period" className="text-[11px] text-muted">
              Periode
            </label>
            <select
              id="ov-period"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className={selectClass}
            >
              <option value="30d">30 hari terakhir</option>
              <option value="7d">7 hari terakhir</option>
              <option value="90d">90 hari terakhir</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setBranch(pendingBranch)}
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
              {data.responsesDelta}
            </span>
          </div>
          <p className="mt-5 text-[24px] font-extrabold leading-none">
            {data.totalResponses}
          </p>
          <p className="mt-2 text-[11px] text-muted">Total Respons Survei</p>
        </div>

        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-start justify-between">
            <div className="grid size-9 place-items-center rounded-xl bg-slate-100 text-ink">
              <TrendingUp className="size-4" />
            </div>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[9px] font-bold text-emerald-700">
              {data.satisfactionDelta}
            </span>
          </div>
          <p className="mt-5 text-[24px] font-extrabold leading-none">
            {data.avgSatisfaction}
          </p>
          <p className="mt-2 text-[11px] text-muted">
            Rata-rata Kepuasan Pelanggan
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-start justify-between">
            <div className="grid size-9 place-items-center rounded-xl bg-slate-100 text-ink">
              <Smile className="size-4" />
            </div>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[9px] font-bold text-amber-700">
              {data.ambienceTarget}
            </span>
          </div>
          <p className="mt-5 text-[24px] font-extrabold leading-none">
            {data.avgAmbience}
          </p>
          <p className="mt-2 text-[11px] text-muted">
            Rata-rata Penilaian Ambience
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-start justify-between">
            <div className="grid size-9 place-items-center rounded-xl bg-slate-100 text-ink">
              <Wrench className="size-4" />
            </div>
            <span className="rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-[9px] font-bold text-rose-700">
              {data.complaintsBadge}
            </span>
          </div>
          <p className="mt-5 text-[24px] font-extrabold leading-none">
            {data.totalComplaints}
          </p>
          <p className="mt-2 text-[11px] text-muted">
            Total Keluhan dan Masukan
          </p>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.65fr_1fr]">
        <section className="rounded-2xl border border-line bg-white p-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="text-[14px] font-bold">Tren feedback pelanggan</h2>
              <p className="mt-0.5 text-[10px] text-slate-400">
                8 minggu terakhir · {data.label}
              </p>
            </div>
            <div className="flex items-center gap-4 text-[10px] text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-slate-900" />
                Respons
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-slate-400" />
                Rating
              </span>
            </div>
          </div>

          <div className="mt-6">
            <MultiLineChart
              ariaLabel="Grafik tren respons dan rating 8 minggu terakhir"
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
          </div>
        </section>

        <section className="flex flex-col rounded-2xl border border-line bg-white p-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-[14px] font-bold">Fokus awal perbaikan</h2>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Skor terendah dari 8 meja
              </p>
            </div>
            <span className="rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-[9px] font-semibold text-rose-700">
              {priorityTables.length} meja
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {priorityTables.map((t, idx) => (
              <div
                key={t.number}
                className="rounded-xl border border-line bg-white p-3.5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      Prioritas {idx + 1}
                    </p>
                    <p className="mt-1 text-[13px] font-extrabold">{t.name}</p>
                  </div>
                  <span className="text-[15px] font-extrabold text-rose-600">
                    {t.score.toFixed(1)}
                  </span>
                </div>
                <p className="mt-2 text-[10px] text-slate-500">{t.issue}</p>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-4">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-3">
              <p className="text-[10px] font-bold leading-snug text-amber-800">
                2 tindakan melewati target review
              </p>
              <Link
                href="/admin/tracking"
                className="flex shrink-0 items-center gap-1 text-[10px] font-bold text-ink hover:underline"
              >
                <ArrowRight className="size-3" />
                Tinjau
              </Link>
            </div>
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-[14px] font-bold">Rating ambience</h2>
            <p className="mt-0.5 text-[10px] text-slate-400">
              Per kategori · 30 hari terakhir
            </p>
          </div>
          <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[9px] font-semibold text-amber-700">
            {data.ambienceSummaryBadge}
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {fourCategories.map((c) => {
            const isLow = c.score < 4;
            return (
              <div
                key={c.label}
                className="rounded-xl border border-line bg-white p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold">{c.label}</p>
                  <p className="text-[14px] font-extrabold">
                    {Number.isInteger(c.score) ? c.score : c.score.toFixed(1)}
                  </p>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={cn(
                      "h-full rounded-full",
                      isLow ? "bg-amber-500" : "bg-ink"
                    )}
                    style={{ width: `${(c.score / 5) * 100}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[14px] font-bold">Masukan terbaru</h2>
            <p className="mt-0.5 text-[10px] text-slate-400">
              Respons tersinkron dari Google Sheets
            </p>
          </div>

          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari..."
              aria-label="Cari masukan terbaru"
              className="w-full rounded-xl border border-line bg-white py-2 pl-8 pr-3 text-[11px] outline-none focus:border-ink"
            />
          </div>
        </div>

        {selectedResponse && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-slate-50 px-4 py-2.5 text-[11px]">
            <span>
              <strong>{selectedResponse.id}</strong> ({selectedResponse.table} ·{" "}
              {selectedResponse.category}): &ldquo;{selectedResponse.comment}&rdquo;
            </span>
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
                <th className="py-2.5 pr-4">Waktu</th>
                <th className="px-4 py-2.5">Meja</th>
                <th className="px-4 py-2.5">Kategori</th>
                <th className="px-4 py-2.5">Rating</th>
                <th className="px-4 py-2.5">Masukan</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="py-2.5 pl-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredResponses.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4 font-bold">{r.time}</td>
                  <td className="px-4 py-3.5 text-slate-600">{r.table}</td>
                  <td className="px-4 py-3.5 text-slate-600">{r.category}</td>
                  <td className="px-4 py-3.5 text-slate-600">{r.rating} / 5</td>
                  <td className="px-4 py-3.5 text-slate-600">{r.comment}</td>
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
                      Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
