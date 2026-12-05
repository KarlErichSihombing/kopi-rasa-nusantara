"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Clock,
  CreditCard,
  Filter,
  MessageSquare,
  Search,
  TrendingUp,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import MultiLineChart from "./MultiLineChart";
import {
  branchPerformances,
  dashboardWeeklyTrend,
  weeklyTrendLabels,
  type BranchTrendStatus,
} from "@/data/management";

const selectClass =
  "rounded-xl border border-line bg-white px-3 py-2 text-[11px] font-semibold outline-none focus:border-ink";

const trendBadge: Record<BranchTrendStatus, { label: string; className: string }> = {
  naik: {
    label: "Naik",
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
  stabil: {
    label: "Stabil",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
  "perlu-perhatian": {
    label: "Perlu perhatian",
    className: "border-rose-200 bg-rose-50 text-rose-700",
  },
};

const priorityActions = [
  {
    issue: "Stopkontak area timur",
    source: "12 feedback",
    priority: "High" as const,
    pic: "Nadya S.",
    status: "In Progress" as const,
  },
  {
    issue: "Lampu meja 05 redup",
    source: "Audit harian",
    priority: "Medium" as const,
    pic: "Bagas",
    status: "To Do" as const,
  },
  {
    issue: "Panel akustik zona B",
    source: "Sensor 58 dB",
    priority: "High" as const,
    pic: "Luthfi H.",
    status: "In Progress" as const,
  },
];

const kpiCards = [
  {
    key: "customers",
    icon: Users,
    badge: "+84",
    value: "1.120",
    label: "Pelanggan aktif",
  },
  {
    key: "rpr90",
    icon: TrendingUp,
    badge: "+6,4%",
    value: "42,8%",
    label: "RPR90",
  },
  {
    key: "dwell",
    icon: Clock,
    badge: "+19 min",
    value: "72 min",
    label: "Avg. Dwell Time",
  },
  {
    key: "ambience",
    icon: MessageSquare,
    badge: "+0,4",
    value: "4,6 / 5",
    label: "Skor Ambience",
  },
  {
    key: "transactions",
    icon: CreditCard,
    badge: "96,1%",
    value: "2.052",
    label: "Transaksi valid",
  },
];

const actionProgress = [
  { label: "To Do", count: 3, max: 13, barClass: "bg-slate-400" },
  { label: "In Progress", count: 2, max: 13, barClass: "bg-amber-400" },
  { label: "Done", count: 8, max: 13, barClass: "bg-emerald-500" },
];

export default function DashboardView() {
  const [branchFilter, setBranchFilter] = useState("all");
  const [periodFilter, setPeriodFilter] = useState("30d");
  const [segmentFilter, setSegmentFilter] = useState("all");
  const [appliedBranch, setAppliedBranch] = useState("all");
  const [branchSearch, setBranchSearch] = useState("");
  const [actionSearch, setActionSearch] = useState("");

  const filteredBranches = useMemo(() => {
    const q = branchSearch.trim().toLowerCase();
    return branchPerformances.filter((b) => {
      if (appliedBranch !== "all" && b.slug !== appliedBranch) return false;
      if (!q) return true;
      return b.name.toLowerCase().includes(q);
    });
  }, [appliedBranch, branchSearch]);

  const filteredActions = useMemo(() => {
    const q = actionSearch.trim().toLowerCase();
    if (!q) return priorityActions;
    return priorityActions.filter((a) =>
      `${a.issue} ${a.source} ${a.pic} ${a.priority} ${a.status}`
        .toLowerCase()
        .includes(q)
    );
  }, [actionSearch]);

  return (
    <div className="space-y-4">
      <section className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="mgmt-branch" className="text-[11px] text-muted">
              Cabang
            </label>
            <select
              id="mgmt-branch"
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value)}
              className={selectClass}
            >
              <option value="all">Semua cabang</option>
              <option value="malang">Malang</option>
              <option value="surabaya">Surabaya</option>
              <option value="batu">Batu</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="mgmt-period" className="text-[11px] text-muted">
              Periode
            </label>
            <select
              id="mgmt-period"
              value={periodFilter}
              onChange={(e) => setPeriodFilter(e.target.value)}
              className={selectClass}
            >
              <option value="30d">30 hari terakhir</option>
              <option value="7d">7 hari terakhir</option>
              <option value="90d">90 hari terakhir</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="mgmt-segment" className="text-[11px] text-muted">
              Segmen
            </label>
            <select
              id="mgmt-segment"
              value={segmentFilter}
              onChange={(e) => setSegmentFilter(e.target.value)}
              className={selectClass}
            >
              <option value="all">Semua pelanggan</option>
              <option value="wfc">Pelanggan WFC</option>
              <option value="regular">Reguler</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setAppliedBranch(branchFilter)}
          className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2 text-[11px] font-semibold transition hover:bg-slate-50"
        >
          <Filter className="size-3.5" />
          Terapkan filter
        </button>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.key}
              className="rounded-2xl border border-line bg-white p-4"
            >
              <div className="flex items-start justify-between">
                <div className="grid size-9 place-items-center rounded-xl bg-slate-100 text-ink">
                  <Icon className="size-4" />
                </div>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[9px] font-bold text-emerald-700">
                  {card.badge}
                </span>
              </div>
              <p className="mt-5 text-[24px] font-extrabold leading-none">
                {card.value}
              </p>
              <p className="mt-2 text-[11px] font-semibold text-muted">
                {card.label}
              </p>
            </div>
          );
        })}
      </div>

      <section className="rounded-2xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[14px] font-bold">
              Perbandingan performa cabang
            </h2>
            <p className="mt-0.5 text-[10px] text-slate-400">
              Indikator MOV pada periode terpilih
            </p>
          </div>

          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={branchSearch}
              onChange={(e) => setBranchSearch(e.target.value)}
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
                <th className="px-4 py-2.5">Tindakan Selesai</th>
                <th className="py-2.5 pl-4">Tren</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredBranches.map((b) => {
                const badge = trendBadge[b.trend];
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
                      {b.actionsDonePct}%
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
              <h2 className="text-[14px] font-bold">Tren RPR90 &amp; dwell time</h2>
              <p className="mt-0.5 text-[10px] text-slate-400">
                8 minggu terakhir
              </p>
            </div>
            <div className="flex items-center gap-4 text-[10px] text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-slate-900" />
                RPR90
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-slate-400" />
                Dwell time
              </span>
            </div>
          </div>

          <div className="mt-5">
            <MultiLineChart
              ariaLabel="Grafik tren RPR90 dan dwell time 8 minggu terakhir"
              labels={weeklyTrendLabels}
              series={[
                {
                  label: "Dwell time",
                  values: dashboardWeeklyTrend.dwellTime,
                  strokeClass: "stroke-slate-400",
                },
                {
                  label: "RPR90",
                  values: dashboardWeeklyTrend.rpr90.map((v) => v * 1.75),
                  strokeClass: "stroke-slate-900",
                },
              ]}
            />
          </div>
        </section>

        <section className="flex flex-col rounded-2xl border border-line bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] font-bold">Status tindakan</h2>
            <Link
              href="/management/actions"
              className="text-[10px] font-semibold text-slate-500 transition hover:text-ink"
            >
              Lihat semua
            </Link>
          </div>

          <div className="mt-5 space-y-4">
            {actionProgress.map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-600">{item.label}</span>
                  <span className="font-bold">{item.count}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={cn("h-full rounded-full", item.barClass)}
                    style={{ width: `${(item.count / item.max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-5">
            <div className="rounded-xl border border-line bg-slate-50 p-3.5">
              <p className="text-[11px] font-bold">
                2 tindakan melewati target SLA
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Perlu eskalasi supervisor hari ini.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[14px] font-bold">Tindakan prioritas</h2>
            <p className="mt-0.5 text-[10px] text-slate-400">
              Masalah dengan urgensi tinggi
            </p>
          </div>

          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={actionSearch}
              onChange={(e) => setActionSearch(e.target.value)}
              placeholder="Cari..."
              aria-label="Cari tindakan prioritas"
              className="w-full rounded-xl border border-line bg-white py-2 pl-8 pr-3 text-[11px] outline-none focus:border-ink"
            />
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-[11px]">
            <thead>
              <tr className="border-b border-line text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                <th className="py-2.5 pr-4">Masalah</th>
                <th className="px-4 py-2.5">Sumber</th>
                <th className="px-4 py-2.5">Prioritas</th>
                <th className="px-4 py-2.5">Penanggung Jawab</th>
                <th className="py-2.5 pl-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredActions.map((a) => (
                <tr key={a.issue} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4 font-bold">{a.issue}</td>
                  <td className="px-4 py-3.5 text-slate-600">{a.source}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={cn(
                        "inline-block rounded-full border px-2.5 py-0.5 text-[9px] font-semibold",
                        a.priority === "High"
                          ? "border-rose-200 bg-rose-50 text-rose-700"
                          : "border-amber-200 bg-amber-50 text-amber-700"
                      )}
                    >
                      {a.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{a.pic}</td>
                  <td className="py-3.5 pl-4">
                    <span
                      className={cn(
                        "inline-block rounded-full border px-2.5 py-0.5 text-[9px] font-semibold",
                        a.status === "In Progress"
                          ? "border-amber-200 bg-amber-50 text-amber-700"
                          : "border-slate-200 bg-slate-50 text-slate-600"
                      )}
                    >
                      {a.status}
                    </span>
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
