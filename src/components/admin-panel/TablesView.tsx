"use client";

import { useMemo, useState } from "react";
import { Armchair, Filter, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  BranchFilter,
  PeriodFilter,
  UrgencyLevel,
} from "@/lib/sheets-analytics";
import { branchOptions, periodOptions, useAdminBranch } from "./BranchContext";

const selectClass =
  "rounded-xl border border-line bg-white px-3 py-2 text-[11px] font-semibold outline-none focus:border-ink";

const priorityBadge: Record<UrgencyLevel, string> = {
  Low: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Medium: "border-amber-200 bg-amber-50 text-amber-700",
  High: "border-rose-200 bg-rose-50 text-rose-700",
};

export default function TablesView() {
  const { branch, period, setFilters, data, refresh } = useAdminBranch();
  const [query, setQuery] = useState("");

  const tables = useMemo(() => data?.tables ?? [], [data?.tables]);

  const focusTables = useMemo(
    () => tables.filter((t) => Boolean(t.focusLabel)),
    [tables]
  );

  const filteredTables = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tables;
    return tables.filter((t) =>
      `${t.name} ${t.issue} ${t.condition} ${t.priority ?? ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [tables, query]);

  return (
    <div className="space-y-4">
      <section className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="tb-branch" className="text-[11px] text-muted">
              Cabang
            </label>
            <select
              id="tb-branch"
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
            <label htmlFor="tb-period" className="text-[11px] text-muted">
              Periode
            </label>
            <select
              id="tb-period"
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

      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white px-5 py-4">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            Prioritas perbaikan awal
          </p>
          <p className="mt-1 text-[13px] font-extrabold">
            {focusTables.length > 0
              ? `${focusTables.map((t) => t.name).join(" dan ")} memiliki skor terendah`
              : "Belum ada meja yang masuk kategori prioritas perbaikan"}
          </p>
        </div>
        <span className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-[10px] font-semibold text-rose-700">
          {focusTables.length} dari {tables.length} meja
        </span>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tables.map((t) => {
          const isHigh = t.priority === "High";
          const score = t.score ?? 0;
          return (
            <article
              key={t.number}
              className={cn(
                "flex flex-col rounded-2xl border border-line bg-white p-4",
                isHigh && "border-t-2 border-t-rose-500"
              )}
            >
              <div className="flex items-start justify-between">
                <div
                  className={cn(
                    "grid size-9 place-items-center rounded-xl",
                    isHigh
                      ? "bg-rose-50 text-rose-600"
                      : "bg-slate-100 text-ink"
                  )}
                >
                  <Armchair className="size-4" />
                </div>
                {t.priority ? (
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 text-[9px] font-semibold",
                      priorityBadge[t.priority]
                    )}
                  >
                    {t.priority}
                  </span>
                ) : (
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[9px] font-semibold text-slate-400">
                    Kosong
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-end justify-between">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Meja
                  </p>
                  <p className="mt-1 text-[22px] font-extrabold leading-none">
                    {t.number}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[16px] font-extrabold leading-none">
                    {t.score !== null ? t.score.toFixed(1) : "—"}
                  </p>
                  <p className="mt-1 text-[9px] text-slate-400">
                    {t.responseCount} respons
                  </p>
                </div>
              </div>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={cn(
                    "h-full rounded-full",
                    isHigh ? "bg-rose-500" : "bg-ink"
                  )}
                  style={{ width: `${(score / 5) * 100}%` }}
                />
              </div>

              <div className="mt-4">
                <p className="text-[9px] text-slate-400">Isu utama</p>
                <p className="mt-1 text-[11px] font-semibold text-slate-700">
                  {t.issue}
                </p>
              </div>

              <div className="mt-auto flex items-center justify-between pt-4 text-[10px]">
                <span className="text-slate-400">Kondisi</span>
                <span className="font-bold text-ink">{t.condition}</span>
              </div>

              {t.focusLabel && (
                <div className="mt-3 rounded-lg bg-rose-50 px-3 py-1.5 text-[9px] font-bold text-rose-700">
                  {t.focusLabel}
                </div>
              )}
            </article>
          );
        })}
      </div>

      <section className="rounded-2xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[14px] font-bold">Ringkasan evaluasi meja</h2>
            <p className="mt-0.5 text-[10px] text-slate-400">
              Data aktual teragregasi dari Google Sheets
            </p>
          </div>

          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari..."
              aria-label="Cari ringkasan meja"
              className="w-full rounded-xl border border-line bg-white py-2 pl-8 pr-3 text-[11px] outline-none focus:border-ink"
            />
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-[11px]">
            <thead>
              <tr className="border-b border-line text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                <th className="py-2.5 pr-4">Meja</th>
                <th className="px-4 py-2.5">Respons</th>
                <th className="px-4 py-2.5">Rating Ambience</th>
                <th className="px-4 py-2.5">Isu Utama</th>
                <th className="px-4 py-2.5">Kondisi</th>
                <th className="py-2.5 pl-4">Prioritas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredTables.map((t) => (
                <tr key={t.number} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4 font-bold">{t.name}</td>
                  <td className="px-4 py-3.5 text-slate-600">
                    {t.responseCount}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">
                    {t.score !== null ? `${t.score.toFixed(1)} / 5` : "—"}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{t.issue}</td>
                  <td className="px-4 py-3.5 text-slate-600">{t.condition}</td>
                  <td className="py-3.5 pl-4">
                    {t.priority ? (
                      <span
                        className={cn(
                          "inline-block rounded-full border px-2.5 py-0.5 text-[9px] font-semibold",
                          priorityBadge[t.priority]
                        )}
                      >
                        {t.priority}
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400">—</span>
                    )}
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
