"use client";

import { useMemo, useState } from "react";
import { Filter, Plus, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  BranchFilter,
  ImprovementStatus,
  PeriodFilter,
  UrgencyLevel,
} from "@/lib/sheets-analytics";
import { branchOptions, periodOptions, useAdminBranch } from "./BranchContext";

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
  const { branch, period, setFilters, data, refresh } = useAdminBranch();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [showAdd, setShowAdd] = useState(false);
  const [newDesc, setNewDesc] = useState("");
  const [newBranch, setNewBranch] = useState("Malang");
  const [newCat, setNewCat] = useState("Fasilitas");
  const [newTable, setNewTable] = useState("Meja 01");
  const [newUrgency, setNewUrgency] = useState<UrgencyLevel>("High");
  const [newCost, setNewCost] = useState("Rp0");
  const [newPic, setNewPic] = useState("Tim Shift");
  const [creating, setCreating] = useState(false);

  const items = useMemo(() => data?.improvements ?? [], [data?.improvements]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => {
      if (category !== "all" && i.category !== category) {
        return false;
      }
      if (!q) return true;
      return `${i.id} ${i.branch} ${i.description} ${i.category} ${i.table} ${i.pic} ${i.status}`
        .toLowerCase()
        .includes(q);
    });
  }, [items, category, query]);

  const todoCount = items.filter((i) => i.status === "To Do").length;
  const inProgressCount = items.filter((i) => i.status === "In Progress").length;
  const doneCount = items.filter((i) => i.status === "Done").length;

  async function updateStatus(id: string, nextStatus: ImprovementStatus) {
    setSavingId(id);
    setNotice(null);
    try {
      const res = await fetch("/api/sheets/tracking", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: nextStatus }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Gagal menyimpan status.");
      setNotice(`Status ${id} berhasil diperbarui ke "${nextStatus}" di Google Sheets.`);
      await refresh();
    } catch (err) {
      setNotice(
        err instanceof Error ? err.message : "Gagal memperbarui status."
      );
    } finally {
      setSavingId(null);
    }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!newDesc.trim()) return;
    setCreating(true);
    setNotice(null);
    try {
      const res = await fetch("/api/sheets/tracking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          branch: newBranch,
          description: newDesc.trim(),
          category: newCat,
          table: newTable,
          urgency: newUrgency,
          costLabel: newCost.trim() || "Rp0",
          pic: newPic.trim() || "Tim Shift",
          status: "To Do",
        }),
      });
      const json = (await res.json()) as { id?: string; error?: string };
      if (!res.ok) throw new Error(json.error || "Gagal menambah perbaikan.");
      setNotice(`Tindakan ${json.id} berhasil disimpan ke tab Tracking_Perbaikan.`);
      setNewDesc("");
      setShowAdd(false);
      await refresh();
    } catch (err) {
      setNotice(
        err instanceof Error ? err.message : "Gagal menambah perbaikan."
      );
    } finally {
      setCreating(false);
    }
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
            <label htmlFor="tr-period" className="text-[11px] text-muted">
              Periode
            </label>
            <select
              id="tr-period"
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

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void refresh()}
            className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2 text-[11px] font-semibold transition hover:bg-slate-50"
          >
            <Filter className="size-3.5" />
            Terapkan filter
          </button>
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2 text-[11px] font-semibold text-white transition hover:bg-ink-soft"
          >
            <Plus className="size-3.5" />
            Tambah perbaikan
          </button>
        </div>
      </section>

      {notice && (
        <div className="rounded-xl border border-line bg-white px-4 py-3 text-[11px] font-semibold text-slate-700">
          {notice}
        </div>
      )}

      {showAdd && (
        <form
          onSubmit={handleCreate}
          className="rounded-2xl border border-line bg-white p-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-[13px] font-bold">
              Tambah tindakan perbaikan (simpan ke Google Sheets)
            </h2>
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="text-slate-400 hover:text-ink"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <input
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Deskripsi masalah..."
              required
              className="rounded-xl border border-line px-3 py-2 text-[11px] outline-none focus:border-ink sm:col-span-2"
            />
            <select
              value={newBranch}
              onChange={(e) => setNewBranch(e.target.value)}
              className={selectClass}
            >
              <option value="Malang">Malang</option>
              <option value="Surabaya">Surabaya</option>
              <option value="Batu">Batu</option>
            </select>
            <select
              value={newCat}
              onChange={(e) => setNewCat(e.target.value)}
              className={selectClass}
            >
              <option value="Fasilitas">Fasilitas</option>
              <option value="Pencahayaan">Pencahayaan</option>
              <option value="Kebisingan">Kebisingan</option>
              <option value="Kenyamanan Meja">Kenyamanan Meja</option>
              <option value="Kebersihan">Kebersihan</option>
            </select>
            <select
              value={newTable}
              onChange={(e) => setNewTable(e.target.value)}
              className={selectClass}
            >
              {Array.from({ length: 8 }, (_, i) => {
                const label = `Meja ${String(i + 1).padStart(2, "0")}`;
                return (
                  <option key={label} value={label}>
                    {label}
                  </option>
                );
              })}
            </select>
            <select
              value={newUrgency}
              onChange={(e) => setNewUrgency(e.target.value as UrgencyLevel)}
              className={selectClass}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <input
              value={newCost}
              onChange={(e) => setNewCost(e.target.value)}
              placeholder="Estimasi biaya (mis. Rp450.000)"
              className="rounded-xl border border-line px-3 py-2 text-[11px] outline-none focus:border-ink"
            />
            <input
              value={newPic}
              onChange={(e) => setNewPic(e.target.value)}
              placeholder="PIC"
              className="rounded-xl border border-line px-3 py-2 text-[11px] outline-none focus:border-ink"
            />
          </div>
          <div className="mt-4">
            <button
              type="submit"
              disabled={creating}
              className="rounded-xl bg-ink px-4 py-2 text-[11px] font-semibold text-white transition hover:bg-ink-soft disabled:opacity-50"
            >
              {creating ? "Menyimpan..." : "Simpan ke Google Sheets"}
            </button>
          </div>
        </form>
      )}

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
              Perubahan status langsung tersimpan ke tab Tracking_Perbaikan di
              Google Sheets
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
                <th className="px-4 py-2.5">Cabang</th>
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
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="py-8 text-center text-[11px] text-slate-400"
                  >
                    Belum ada daftar perbaikan di tab Tracking_Perbaikan. Klik
                    &ldquo;Tambah perbaikan&rdquo; untuk mulai mencatat.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 pr-4 font-bold">{item.id}</td>
                    <td className="px-4 py-3.5 text-slate-500">{item.branch}</td>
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
                        disabled={savingId === item.id}
                        onChange={(e) =>
                          void updateStatus(
                            item.id,
                            e.target.value as ImprovementStatus
                          )
                        }
                        className={cn(
                          "rounded-xl border px-2.5 py-1.5 text-[10px] font-semibold outline-none disabled:opacity-50",
                          statusSelectStyle[item.status]
                        )}
                      >
                        <option value="To Do">To Do</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Done">Done</option>
                      </select>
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
