"use client";

import { useMemo, useState } from "react";
import { Filter, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  REF_DATE,
  formatShortDate,
  formatTime,
  statusLabel,
  type Feedback,
  type FeedbackStatus,
} from "@/data/feedback";
import FeedbackBadge from "./FeedbackBadge";

type Filters = {
  from: string;
  to: string;
  scope: "active" | "all";
  status: "all" | FeedbackStatus;
};

const DEFAULT_FILTERS: Filters = { from: "", to: "", scope: "active", status: "all" };

const fieldClass =
  "rounded-xl border border-line bg-white px-3 py-2.5 text-[11px] outline-none focus:border-ink";

const formatScore = (n: number) => n.toFixed(1).replace(".", ",");

function Stat({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <p className="text-[10px] text-slate-400">{label}</p>
      <p className="mt-2 text-[24px] font-extrabold leading-none">{value}</p>
      <p className="mt-2 text-[9px] text-slate-400">{sub}</p>
    </div>
  );
}

function Score({ value }: { value: number }) {
  return (
    <span className={cn(value <= 2 && "font-bold text-rose-600")}>{value} / 5</span>
  );
}

export default function FeedbackView({
  branchSlug,
  items,
}: {
  branchSlug: string;
  items: Feedback[];
}) {
  const [draft, setDraft] = useState<Filters>(DEFAULT_FILTERS);
  const [applied, setApplied] = useState<Filters>(DEFAULT_FILTERS);
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  function apply() {
    if (draft.from && draft.to && draft.from > draft.to) {
      setError("Tanggal mulai tidak boleh setelah tanggal akhir.");
      return;
    }
    setError(null);
    setApplied(draft);
  }

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((f) => {
        if (applied.scope === "active" && f.branch !== branchSlug) return false;
        if (applied.status !== "all" && f.status !== applied.status) return false;
        if (applied.from && f.date < applied.from) return false;
        if (applied.to && f.date > applied.to) return false;
        if (!q) return true;
        return `${f.table} ${f.customerId} ${f.comment} ${statusLabel[f.status]}`
          .toLowerCase()
          .includes(q);
      })
      .sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`));
  }, [items, applied, query, branchSlug]);

  const stats = useMemo(() => {
    const scores = rows.flatMap((r) => [r.light, r.outlet, r.music]);
    const avg = scores.length ? scores.reduce((s, v) => s + v, 0) / scores.length : null;
    const ref = new Date(REF_DATE).getTime();
    const thisWeek = rows.filter(
      (r) => (ref - new Date(r.date).getTime()) / 86_400_000 < 7
    ).length;
    const escalated = rows.filter((r) => r.status === "escalated").length;
    const needsReview = rows.filter(
      (r) => r.status === "review" || r.status === "escalated"
    ).length;
    return { avg, thisWeek, escalated, needsReview };
  }, [rows]);

  return (
    <>
      {/* Filter */}
      <section className="mt-6 rounded-2xl border border-line bg-white p-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <div className="flex items-center gap-2">
            <label htmlFor="from" className="text-[10px] text-muted">
              Tanggal mulai
            </label>
            <input
              id="from"
              type="date"
              value={draft.from}
              onChange={(e) => setDraft({ ...draft, from: e.target.value })}
              className={fieldClass}
            />
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="to" className="text-[10px] text-muted">
              Tanggal akhir
            </label>
            <input
              id="to"
              type="date"
              value={draft.to}
              onChange={(e) => setDraft({ ...draft, to: e.target.value })}
              className={fieldClass}
            />
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="scope" className="text-[10px] text-muted">
              Cabang
            </label>
            <select
              id="scope"
              value={draft.scope}
              onChange={(e) =>
                setDraft({ ...draft, scope: e.target.value as Filters["scope"] })
              }
              className={fieldClass}
            >
              <option value="active">Cabang aktif</option>
              <option value="all">Semua cabang</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="status" className="text-[10px] text-muted">
              Status
            </label>
            <select
              id="status"
              value={draft.status}
              onChange={(e) =>
                setDraft({ ...draft, status: e.target.value as Filters["status"] })
              }
              className={fieldClass}
            >
              <option value="all">Semua status</option>
              {(Object.keys(statusLabel) as FeedbackStatus[]).map((k) => (
                <option key={k} value={k}>
                  {statusLabel[k]}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={apply}
            className="flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-[11px] font-semibold transition hover:bg-slate-50"
          >
            <Filter className="size-3.5" />
            Terapkan
          </button>
        </div>
        {error && <p className="mt-3 text-[10px] text-rose-600">{error}</p>}
      </section>

      {/* Ringkasan */}
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Stat
          label="Feedback masuk"
          value={String(rows.length)}
          sub={`+${stats.thisWeek} minggu ini`}
        />
        <Stat
          label="Rata-rata skor"
          value={stats.avg === null ? "-" : `${formatScore(stats.avg)} / 5`}
          sub="Target ≥4,5"
        />
        <Stat
          label="Perlu review"
          value={String(stats.needsReview)}
          sub={`${stats.escalated} prioritas tinggi`}
        />
      </div>

      {/* Tabel */}
      <section className="mt-4 min-w-0 rounded-2xl border border-line bg-white">
        <div className="flex items-start justify-between gap-4 p-5">
          <div>
            <h2 className="text-[14px] font-extrabold">Daftar feedback pelanggan</h2>
            <p className="mt-1 text-[10px] text-slate-400">
              Penilaian ambience dan komentar dari QR meja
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

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-y border-line bg-slate-50/60 text-[9px] uppercase tracking-[0.15em] text-slate-400">
                <th className="px-5 py-3 font-semibold">Tanggal</th>
                <th className="py-3 font-semibold">Meja</th>
                <th className="py-3 font-semibold">Customer ID</th>
                <th className="py-3 font-semibold">Cahaya</th>
                <th className="py-3 font-semibold">Stopkontak</th>
                <th className="py-3 font-semibold">Musik</th>
                <th className="py-3 font-semibold">Komentar</th>
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="text-[11px]">
              {rows.map((f) => (
                <tr key={f.id} className="border-b border-line last:border-0">
                  <td className="whitespace-nowrap px-5 py-4 font-bold">
                    {formatShortDate(f.date)} · {formatTime(f.time)}
                  </td>
                  <td className="whitespace-nowrap py-4 text-slate-500">{f.table}</td>
                  <td className="whitespace-nowrap py-4 text-slate-500">{f.customerId}</td>
                  <td className="whitespace-nowrap py-4 text-slate-600">
                    <Score value={f.light} />
                  </td>
                  <td className="whitespace-nowrap py-4 text-slate-600">
                    <Score value={f.outlet} />
                  </td>
                  <td className="whitespace-nowrap py-4 text-slate-600">
                    <Score value={f.music} />
                  </td>
                  <td className="min-w-[180px] py-4 pr-4 text-slate-600">{f.comment}</td>
                  <td className="px-5 py-4">
                    <FeedbackBadge status={f.status} />
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-10 text-center text-slate-400">
                    Tidak ada feedback yang cocok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}