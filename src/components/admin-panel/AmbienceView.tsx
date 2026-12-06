"use client";

import { useMemo, useState } from "react";
import { Filter, Search, Smile } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  adminBranchesList,
  type AdminBranchSlug,
  type AmbienceCondition,
} from "@/data/admin-panel";
import { useAdminBranch } from "./BranchContext";

const selectClass =
  "rounded-xl border border-line bg-white px-3 py-2 text-[11px] font-semibold outline-none focus:border-ink";

const conditionBadge: Record<AmbienceCondition, string> = {
  Cukup: "border-amber-200 bg-amber-50 text-amber-700",
  Perhatian: "border-rose-200 bg-rose-50 text-rose-700",
  Baik: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

export default function AmbienceView() {
  const { branch, setBranch, data } = useAdminBranch();
  const [pendingBranch, setPendingBranch] = useState<AdminBranchSlug>(branch);
  const [period, setPeriod] = useState("30d");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return data.ambienceCategories;
    return data.ambienceCategories.filter((c) =>
      `${c.label} ${c.condition} ${c.finding} ${c.recommendation}`
        .toLowerCase()
        .includes(q)
    );
  }, [data.ambienceCategories, query]);

  return (
    <div className="space-y-4">
      <section className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="amb-branch" className="text-[11px] text-muted">
              Cabang
            </label>
            <select
              id="amb-branch"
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
            <label htmlFor="amb-period" className="text-[11px] text-muted">
              Periode
            </label>
            <select
              id="amb-period"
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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {data.ambienceCategories.map((c) => (
          <div
            key={c.label}
            className="rounded-2xl border border-line bg-white p-4"
          >
            <div className="flex items-start justify-between">
              <div className="grid size-9 place-items-center rounded-xl bg-slate-100 text-ink">
                <Smile className="size-4" />
              </div>
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-[9px] font-semibold",
                  conditionBadge[c.condition]
                )}
              >
                {c.condition}
              </span>
            </div>
            <p className="mt-5 text-[22px] font-extrabold leading-none">
              {Number.isInteger(c.score) ? c.score : c.score.toFixed(1)} / 5
            </p>
            <p className="mt-2 text-[11px] text-muted">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.65fr_1fr]">
        <section className="rounded-2xl border border-line bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[14px] font-bold">Evaluasi manual ambience</h2>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Kesimpulan dari rating dan komentar pelanggan
              </p>
            </div>

            <div className="relative w-full sm:w-52">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari..."
                aria-label="Cari aspek ambience"
                className="w-full rounded-xl border border-line bg-white py-2 pl-8 pr-3 text-[11px] outline-none focus:border-ink"
              />
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-[11px]">
              <thead>
                <tr className="border-b border-line text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  <th className="py-2.5 pr-4">Aspek</th>
                  <th className="px-3 py-2.5">Rating</th>
                  <th className="px-3 py-2.5">Kondisi</th>
                  <th className="px-3 py-2.5">Temuan Utama</th>
                  <th className="py-2.5 pl-3">Tindakan Disarankan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((c) => (
                  <tr key={c.label} className="hover:bg-slate-50/70">
                    <td className="py-3.5 pr-4 font-bold">
                      {c.label.replace("Tingkat ", "")}
                    </td>
                    <td className="px-3 py-3.5 text-slate-600">
                      {c.score.toFixed(1).replace(".", ",")} / 5
                    </td>
                    <td className="px-3 py-3.5">
                      <span
                        className={cn(
                          "inline-block rounded-full border px-2.5 py-0.5 text-[9px] font-semibold",
                          conditionBadge[c.condition]
                        )}
                      >
                        {c.condition}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-slate-600">{c.finding}</td>
                    <td className="py-3.5 pl-3 text-slate-600">
                      {c.recommendation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="space-y-4">
          <section className="rounded-2xl border border-line bg-white p-5">
            <h2 className="text-[14px] font-bold">
              Insight yang dapat ditindaklanjuti
            </h2>
            <div className="mt-4 space-y-3">
              {data.insights.map((ins) => (
                <div
                  key={ins.number}
                  className="flex items-start gap-3 rounded-xl border border-line bg-white p-3.5"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-ink text-[10px] font-bold text-white">
                    {ins.number}
                  </span>
                  <div>
                    <p className="text-[11px] font-bold leading-snug">
                      {ins.text}
                    </p>
                    <p
                      className={cn(
                        "mt-1 text-[10px] font-semibold",
                        ins.priority === "High priority"
                          ? "text-rose-600"
                          : "text-amber-600"
                      )}
                    >
                      {ins.priority}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-white p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Review hari ini
                </p>
                <p className="mt-1 text-[14px] font-extrabold">
                  {data.todayReview.openCount} temuan perlu dicek
                </p>
              </div>
              <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[9px] font-semibold text-amber-700">
                Open
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl border border-line bg-slate-50/70 py-3">
                <p className="text-[16px] font-extrabold">
                  {data.todayReview.high}
                </p>
                <p className="mt-0.5 text-[9px] text-slate-400">High</p>
              </div>
              <div className="rounded-xl border border-line bg-slate-50/70 py-3">
                <p className="text-[16px] font-extrabold">
                  {data.todayReview.medium}
                </p>
                <p className="mt-0.5 text-[9px] text-slate-400">Medium</p>
              </div>
              <div className="rounded-xl border border-line bg-slate-50/70 py-3">
                <p className="text-[16px] font-extrabold">
                  {data.todayReview.done}
                </p>
                <p className="mt-0.5 text-[9px] text-slate-400">Selesai</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
