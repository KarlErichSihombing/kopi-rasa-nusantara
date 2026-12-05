"use client";

import { useMemo, useState } from "react";
import { Filter, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { cohortRows, cohortRuleCards, type CohortStatus } from "@/data/management";

const selectClass =
  "rounded-xl border border-line bg-white px-3 py-2 text-[11px] font-semibold outline-none focus:border-ink";

const cohortKpis = [
  {
    label: "COHORT MATANG",
    value: "3 / 5",
    sub: "Sudah melewati 90 hari",
  },
  {
    label: "JUMLAH PELANGGAN (N)",
    value: "613",
    sub: "Pada cohort matang",
  },
  {
    label: "PEMBELIAN ULANG",
    value: "268",
    sub: "Dalam 90 hari observasi",
  },
  {
    label: "RPR90 MATANG",
    value: "43,7%",
    sub: "+5,9 pt vs baseline",
  },
];

export default function CohortView() {
  const [periodFilter, setPeriodFilter] = useState("jan-mei-2025");
  const [branchFilter, setBranchFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | CohortStatus>("all");
  const [ruleVersion, setRuleVersion] = useState("RPR90-v1.2");
  const [appliedStatus, setAppliedStatus] = useState<"all" | CohortStatus>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cohortRows.filter((row) => {
      if (appliedStatus !== "all" && row.status !== appliedStatus) return false;
      if (!q) return true;
      return `${row.period} ${row.statusLabel} ${row.ruleVersion}`
        .toLowerCase()
        .includes(q);
    });
  }, [appliedStatus, query]);

  return (
    <div className="space-y-4">
      <section className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="coh-period" className="text-[11px] text-muted">
              Periode cohort
            </label>
            <select
              id="coh-period"
              value={periodFilter}
              onChange={(e) => setPeriodFilter(e.target.value)}
              className={selectClass}
            >
              <option value="jan-mei-2025">Jan–Mei 2025</option>
              <option value="sep-des-2024">Sep–Des 2024</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="coh-branch" className="text-[11px] text-muted">
              Cabang
            </label>
            <select
              id="coh-branch"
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
            <label htmlFor="coh-status" className="text-[11px] text-muted">
              Status observasi
            </label>
            <select
              id="coh-status"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "all" | CohortStatus)
              }
              className={selectClass}
            >
              <option value="all">Semua status</option>
              <option value="matang">Matang</option>
              <option value="observasi">Dalam observasi</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="coh-rule" className="text-[11px] text-muted">
              Versi aturan
            </label>
            <select
              id="coh-rule"
              value={ruleVersion}
              onChange={(e) => setRuleVersion(e.target.value)}
              className={selectClass}
            >
              <option value="RPR90-v1.2">RPR90-v1.2</option>
              <option value="RPR90-v1.1">RPR90-v1.1</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setAppliedStatus(statusFilter)}
          className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2 text-[11px] font-semibold transition hover:bg-slate-50"
        >
          <Filter className="size-3.5" />
          Terapkan
        </button>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cohortKpis.map((kpi) => (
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
            <p className="mt-2.5 text-[10px] text-slate-400">{kpi.sub}</p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[14px] font-bold">
              Hasil observasi cohort RPR90
            </h2>
            <p className="mt-0.5 text-[10px] text-slate-400">
              RPR90 ditampilkan setelah setiap cohort melewati 90 hari
            </p>
          </div>

          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari..."
              aria-label="Cari periode cohort"
              className="w-full rounded-xl border border-line bg-white py-2 pl-8 pr-3 text-[11px] outline-none focus:border-ink"
            />
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-[11px]">
            <thead>
              <tr className="border-b border-line text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                <th className="py-2.5 pr-4">Periode Cohort</th>
                <th className="px-4 py-2.5">Jumlah Pelanggan (n)</th>
                <th className="px-4 py-2.5">Pembelian Ulang</th>
                <th className="px-4 py-2.5">Status Pengamatan</th>
                <th className="px-4 py-2.5">RPR90</th>
                <th className="py-2.5 pl-4">Versi Aturan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((row) => (
                <tr key={row.period} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4 font-bold">{row.period}</td>
                  <td className="px-4 py-3.5 text-slate-600">
                    {row.customers}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">
                    {row.repeatPurchases ?? "—"}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={cn(
                        "inline-block rounded-full border px-2.5 py-0.5 text-[9px] font-semibold",
                        row.status === "matang"
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-amber-200 bg-amber-50 text-amber-700"
                      )}
                    >
                      {row.statusLabel}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{row.rpr90}</td>
                  <td className="py-3.5 pl-4 text-slate-500">
                    {row.ruleVersion}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-[14px] font-bold">Aturan perhitungan aktif</h2>
            <p className="mt-0.5 text-[10px] text-slate-400">
              {ruleVersion} · Berlaku sejak 1 Jan 2025
            </p>
          </div>

          <span className="rounded-full bg-ink px-3 py-1 text-[10px] font-semibold text-white">
            Versioned rule
          </span>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {cohortRuleCards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-line bg-white p-4"
            >
              <p className="text-[11px] font-bold">{card.title}</p>
              <p className="mt-1.5 text-[10px] leading-relaxed text-slate-500">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
