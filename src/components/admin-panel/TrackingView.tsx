"use client";

import { useMemo, useState } from "react";
import { Filter, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  adminBranchesList,
  type AdminBranchSlug,
  type ImprovementItem,
  type ImprovementStatus,
  type UrgencyLevel,
} from "@/data/admin-panel";
import { useAdminBranch } from "./BranchContext";

const selectClass =
  "rounded-xl border border-line bg-white px-3 py-2 text-[11px] font-semibold outline-none focus:border-ink";

const urgencyBadge: Record<UrgencyLevel, string> = {
  High: "border-rose-200 bg-rose-50 text-rose-700",
  Medium: "border-amber-200 bg-amber-50 text-amber-700",
  Low: "border-slate-200 bg-slate-50 text-slate-600",
};

const statusSelectStyle: Record<ImprovementStatus, string> = {
  "To Do": "border-slate-200 bg-slate-50 text-slate-700",
  "In Progress": "border-amber-200 bg-amber-50 text-amber-700",
  Done: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

export default function TrackingView() {
  const { branch, setBranch, data } = useAdminBranch();
  const [pendingBranch, setPendingBranch] = useState<AdminBranchSlug>(branch);
  const [period, setPeriod] = useState("30d");
  const [category, setCategory] = useState("all");
  const [appliedCategory, setAppliedCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [overrides, setOverrides] = useState<Record<string, ImprovementStatus>>(
    {}
  );

  const items: ImprovementItem[] = useMemo(
    () =>
      data.improvements.map((i) => ({
        ...i,
        status: overrides[`${branch}:${i.id}`] ?? i.status,
      })),
    [branch, data.improvements, overrides]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => {
      if (appliedCategory !== "all" && i.category !== appliedCategory) {
        return false;
      }
      if (!q) return true;
      return `${i.id} ${i.description} ${i.category} ${i.table} ${i.pic} ${i.status}`
        .toLowerCase()
        .includes(q);
    });
  }, [items, appliedCategory, query]);

  const todoCount = items.filter((i) => i.status === "To Do").length;
  const inProgressCount = items.filter((i) => i.status === "In Progress").length;
  const doneCount = items.filter((i) => i.status === "Done").length;

  function applyFilters() {
    setBranch(pendingBranch);
    setAppliedCategory(category);
  }

  function updateStatus(id: string, next: ImprovementStatus) {
    setOverrides((prev) => ({ ...prev, [`${branch}:${id}`]: next }));
  }

  return (
    <div className="space-y-4">
      <section className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="tr-branch" className="text-[11px] text-muted">
              Cabang
            </label>
            <select
              id="tr-branch"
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
            <label htmlFor="tr-period" className="text-[11px] text-muted">
              Periode
            </label>
            <select
              id="tr-period"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className={selectClass}
            >
              <option value="30d">30 hari terakhir</option>
              <option value="7d">7 hari terakhir</option>
              <option value="90d">90 hari terakhir</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="tr-cat" className="text-[11px] text-muted">
              Kategori
            </label>
            <select
              id="tr-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={selectClass}
            >
              <option value="all">Semua kategori</option>
              <option value="Fasilitas">Fasilitas</option>
              <option value="Pencahayaan">Pencahayaan</option>
              <option value="Kebisingan">Kebisingan</option>
              <option value="Kenyamanan Meja">Kenyamanan Meja</option>
              <option value="Kebersihan">Kebersihan</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={applyFilters}
          className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2 text-[11px] font-semibold transition hover:bg-slate-50"
        >
          <Filter className="size-3.5" />
          Terapkan filter
        </button>
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-white p-5">
          <p className="text-[10px] text-slate-400">To Do</p>
          <div className="mt-2 flex items-center justify-between">
            <p className="text-[26px] font-extrabold leading-none">
              {todoCount}
            </p>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[9px] font-semibold text-slate-600">
              To Do
            </span>
          </div>
          <p className="mt-2.5 text-[10px] text-slate-400">Belum dikerjakan</p>
        </div>

        <div className="rounded-2xl border border-line bg-white p-5">
          <p className="text-[10px] text-slate-400">In Progress</p>
          <div className="mt-2 flex items-center justify-between">
            <p className="text-[26px] font-extrabold leading-none">
              {inProgressCount}
            </p>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[9px] font-semibold text-amber-700">
              In Progress
            </span>
          </div>
          <p className="mt-2.5 text-[10px] text-slate-400">Sedang ditangani</p>
        </div>

        <div className="rounded-2xl border border-line bg-white p-5">
          <p className="text-[10px] text-slate-400">Done</p>
          <div className="mt-2 flex items-center justify-between">
            <p className="text-[26px] font-extrabold leading-none">
              {doneCount}
            </p>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[9px] font-semibold text-emerald-700">
              Done
            </span>
          </div>
          <p className="mt-2.5 text-[10px] text-slate-400">Perbaikan selesai</p>
        </div>
      </div>

      <section className="rounded-2xl border border-line bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[14px] font-bold">Daftar improvement</h2>
            <p className="mt-0.5 text-[10px] text-slate-400">
              Ubah status langsung sesuai progres pelaksanaan
            </p>
          </div>

          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari..."
              aria-label="Cari daftar improvement"
              className="w-full rounded-xl border border-line bg-white py-2 pl-8 pr-3 text-[11px] outline-none focus:border-ink"
            />
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-[11px]">
            <thead>
              <tr className="border-b border-line text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                <th className="py-2.5 pr-4">ID</th>
                <th className="px-4 py-2.5">Deskripsi Masalah</th>
                <th className="px-4 py-2.5">Kategori</th>
                <th className="px-4 py-2.5">Meja</th>
                <th className="px-4 py-2.5">Urgensi</th>
                <th className="px-4 py-2.5">Estimasi Biaya</th>
                <th className="px-4 py-2.5">PIC</th>
                <th className="py-2.5 pl-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4 font-bold">{item.id}</td>
                  <td className="px-4 py-3.5 text-slate-700">
                    {item.description}
                  </td>
                  <td className="px-4 py-3.5 text-slate-500">
                    {item.category}
                  </td>
                  <td className="px-4 py-3.5 text-slate-500">{item.table}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={cn(
                        "inline-block rounded-full border px-2.5 py-0.5 text-[9px] font-semibold",
                        urgencyBadge[item.urgency]
                      )}
                    >
                      {item.urgency}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-semibold">
                    {item.costLabel}
                  </td>
                  <td className="px-4 py-3.5 text-slate-500">{item.pic}</td>
                  <td className="py-3.5 pl-4">
                    <select
                      aria-label={`Status ${item.id}`}
                      value={item.status}
                      onChange={(e) =>
                        updateStatus(
                          item.id,
                          e.target.value as ImprovementStatus
                        )
                      }
                      className={cn(
                        "rounded-xl border px-2.5 py-1.5 text-[10px] font-semibold outline-none",
                        statusSelectStyle[item.status]
                      )}
                    >
                      <option value="To Do">To Do</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Done">Done</option>
                    </select>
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
