"use client";

import { useMemo, useState } from "react";
import {
  Check,
  MoreHorizontal,
  Plus,
  TrendingUp,
  Wallet,
  Wrench,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  managementActions,
  RENOVATION_BUDGET_CAP,
  type ActionPriority,
  type ActionStatus,
  type ManagementActionItem,
} from "@/data/management";

const selectClass =
  "rounded-xl border border-line bg-white px-3 py-2 text-[11px] font-semibold outline-none focus:border-ink";

const priorityBadge: Record<ActionPriority, string> = {
  High: "border-rose-200 bg-rose-50 text-rose-700",
  Medium: "border-amber-200 bg-amber-50 text-amber-700",
  Low: "border-slate-200 bg-slate-50 text-slate-600",
};

const columns: ActionStatus[] = ["To Do", "In Progress", "Done"];

function formatRpShort(amount: number) {
  if (amount >= 1_000_000) {
    const jt = amount / 1_000_000;
    const formatted = Number.isInteger(jt)
      ? String(jt)
      : jt.toFixed(1).replace(".", ",");
    return `Rp${formatted} jt`;
  }
  return `Rp${Math.round(amount / 1_000)} rb`;
}

export default function ActionsView() {
  const [items, setItems] = useState<ManagementActionItem[]>(managementActions);
  const [priority, setPriority] = useState<"all" | ActionPriority>("all");
  const [pic, setPic] = useState("all");
  const [sourceType, setSourceType] = useState("all");
  const [view, setView] = useState<"kanban" | "list">("kanban");
  const [showModal, setShowModal] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newBranch, setNewBranch] = useState<"Malang" | "Surabaya" | "Batu">("Malang");
  const [newPriority, setNewPriority] = useState<ActionPriority>("Medium");
  const [newPic, setNewPic] = useState("Nadya S.");
  const [newCost, setNewCost] = useState("1500000");
  const [newDue, setNewDue] = useState("15 Jun 2025");

  const pics = useMemo(
    () => Array.from(new Set(items.map((i) => i.pic))),
    [items]
  );

  const filtered = useMemo(() => {
    return items.filter((i) => {
      if (priority !== "all" && i.priority !== priority) return false;
      if (pic !== "all" && i.pic !== pic) return false;
      if (sourceType !== "all" && i.sourceType !== sourceType) return false;
      return true;
    });
  }, [items, priority, pic, sourceType]);

  const allocated = useMemo(
    () => items.reduce((acc, i) => acc + i.costValue, 0),
    [items]
  );
  const remaining = Math.max(0, RENOVATION_BUDGET_CAP - allocated);

  function cycleStatus(id: string) {
    const order: ActionStatus[] = ["To Do", "In Progress", "Done"];
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next = order[(order.indexOf(item.status) + 1) % order.length];
        return { ...item, status: next };
      })
    );
  }

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const costNum = Math.max(0, Number(newCost) || 0);
    const created: ManagementActionItem = {
      id: `ACT-${String(items.length + 1).padStart(2, "0")}`,
      title: newTitle.trim(),
      branch: newBranch,
      source: "Audit manual",
      sourceType: "audit",
      priority: newPriority,
      pic: newPic,
      picInitial: newPic.charAt(0).toUpperCase(),
      status: "To Do",
      dueDate: newDue,
      costLabel: formatRpShort(costNum),
      costValue: costNum,
    };
    setItems((prev) => [created, ...prev]);
    setNewTitle("");
    setShowModal(false);
  }

  return (
    <div className="space-y-4">
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="flex items-center gap-3.5 rounded-2xl border border-line bg-white p-4">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-ink">
            <Wallet className="size-4" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400">Pagu renovasi</p>
            <p className="mt-1 text-[20px] font-extrabold leading-none">
              Rp50 jt
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-2xl border border-line bg-white p-4">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-ink">
            <Wrench className="size-4" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400">Sudah dialokasikan</p>
            <p className="mt-1 text-[20px] font-extrabold leading-none">
              {formatRpShort(allocated)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-2xl border border-line bg-white p-4">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-ink">
            <TrendingUp className="size-4" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400">Sisa anggaran</p>
            <p className="mt-1 text-[20px] font-extrabold leading-none">
              {formatRpShort(remaining)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-2xl border border-line bg-white p-4">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-ink">
            <Check className="size-4" />
          </div>
          <div>
            <p className="text-[10px] text-slate-400">Selesai / belum</p>
            <p className="mt-1 text-[20px] font-extrabold leading-none">
              {items.filter((i) => i.status === "Done").length} /{" "}
              {items.filter((i) => i.status !== "Done").length}
            </p>
          </div>
        </div>
      </div>

      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="act-prio" className="text-[11px] text-muted">
              Prioritas
            </label>
            <select
              id="act-prio"
              value={priority}
              onChange={(e) =>
                setPriority(e.target.value as "all" | ActionPriority)
              }
              className={selectClass}
            >
              <option value="all">Semua prioritas</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="act-pic" className="text-[11px] text-muted">
              Penanggung jawab
            </label>
            <select
              id="act-pic"
              value={pic}
              onChange={(e) => setPic(e.target.value)}
              className={selectClass}
            >
              <option value="all">Semua PIC</option>
              {pics.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="act-source" className="text-[11px] text-muted">
              Sumber
            </label>
            <select
              id="act-source"
              value={sourceType}
              onChange={(e) => setSourceType(e.target.value)}
              className={selectClass}
            >
              <option value="all">Semua sumber</option>
              <option value="feedback">Feedback</option>
              <option value="audit">Audit</option>
              <option value="sensor">Sensor</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl border border-line bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => setView("kanban")}
              className={cn(
                "rounded-lg px-3 py-1.5 text-[11px] font-semibold transition",
                view === "kanban"
                  ? "bg-ink text-white"
                  : "text-slate-500 hover:text-ink"
              )}
            >
              Kanban
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              className={cn(
                "rounded-lg px-3 py-1.5 text-[11px] font-semibold transition",
                view === "list"
                  ? "bg-ink text-white"
                  : "text-slate-500 hover:text-ink"
              )}
            >
              List
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="flex items-center gap-1.5 rounded-xl bg-ink px-3.5 py-2 text-[11px] font-semibold text-white transition hover:bg-ink-soft"
          >
            <Plus className="size-3.5" />
            Tambah tindakan
          </button>
        </div>
      </section>

      {showModal && (
        <form
          onSubmit={handleAdd}
          className="rounded-2xl border border-line bg-white p-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-[13px] font-bold">Tambah tindakan perbaikan</h2>
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="text-slate-400 hover:text-ink"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Judul tindakan..."
              required
              className="rounded-xl border border-line px-3 py-2 text-[11px] outline-none focus:border-ink sm:col-span-2"
            />
            <select
              value={newBranch}
              onChange={(e) =>
                setNewBranch(e.target.value as "Malang" | "Surabaya" | "Batu")
              }
              className={selectClass}
            >
              <option value="Malang">Malang</option>
              <option value="Surabaya">Surabaya</option>
              <option value="Batu">Batu</option>
            </select>
            <select
              value={newPriority}
              onChange={(e) => setNewPriority(e.target.value as ActionPriority)}
              className={selectClass}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <input
              value={newPic}
              onChange={(e) => setNewPic(e.target.value)}
              placeholder="PIC"
              className="rounded-xl border border-line px-3 py-2 text-[11px] outline-none focus:border-ink"
            />
            <input
              type="number"
              value={newCost}
              onChange={(e) => setNewCost(e.target.value)}
              placeholder="Estimasi biaya (Rp)"
              className="rounded-xl border border-line px-3 py-2 text-[11px] outline-none focus:border-ink"
            />
            <input
              value={newDue}
              onChange={(e) => setNewDue(e.target.value)}
              placeholder="Tenggat"
              className="rounded-xl border border-line px-3 py-2 text-[11px] outline-none focus:border-ink"
            />
            <button
              type="submit"
              className="rounded-xl bg-ink px-4 py-2 text-[11px] font-semibold text-white transition hover:bg-ink-soft"
            >
              Simpan tindakan
            </button>
          </div>
        </form>
      )}

      {view === "kanban" ? (
        <div className="grid gap-4 lg:grid-cols-3">
          {columns.map((col) => {
            const colItems = filtered.filter((i) => i.status === col);
            return (
              <section
                key={col}
                className="rounded-2xl border border-line bg-slate-50/70 p-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-[12px] font-bold">{col}</h2>
                  <span className="grid size-6 place-items-center rounded-full border border-line bg-white text-[10px] font-bold text-slate-600">
                    {colItems.length}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {colItems.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-2xl border border-line bg-white p-4 shadow-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={cn(
                            "rounded-full border px-2.5 py-0.5 text-[9px] font-semibold",
                            priorityBadge[item.priority]
                          )}
                        >
                          {item.priority}
                        </span>
                        <button
                          type="button"
                          onClick={() => cycleStatus(item.id)}
                          title="Ubah status tindakan"
                          className="text-slate-400 transition hover:text-ink"
                        >
                          <MoreHorizontal className="size-4" />
                        </button>
                      </div>

                      <h3 className="mt-3 text-[12px] font-bold leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[10px] text-slate-400">
                        {item.branch} · {item.source}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-500">
                        Tenggat: {item.dueDate}
                      </p>

                      <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                        <span className="text-[11px] font-extrabold">
                          {item.costLabel}
                        </span>
                        <span
                          title={item.pic}
                          className="grid size-6 place-items-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-600"
                        >
                          {item.picInitial}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <section className="rounded-2xl border border-line bg-white p-5">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11px]">
              <thead>
                <tr className="border-b border-line text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  <th className="py-2.5 pr-4">Masalah</th>
                  <th className="px-4 py-2.5">Cabang</th>
                  <th className="px-4 py-2.5">Sumber</th>
                  <th className="px-4 py-2.5">Prioritas</th>
                  <th className="px-4 py-2.5">PIC</th>
                  <th className="px-4 py-2.5">Biaya</th>
                  <th className="px-4 py-2.5">Tenggat</th>
                  <th className="py-2.5 pl-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 pr-4 font-bold">{item.title}</td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {item.branch}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {item.source}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={cn(
                          "inline-block rounded-full border px-2.5 py-0.5 text-[9px] font-semibold",
                          priorityBadge[item.priority]
                        )}
                      >
                        {item.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{item.pic}</td>
                    <td className="px-4 py-3.5 font-semibold">
                      {item.costLabel}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {item.dueDate}
                    </td>
                    <td className="py-3.5 pl-4">
                      <button
                        type="button"
                        onClick={() => cycleStatus(item.id)}
                        className="rounded-full border border-line bg-slate-50 px-2.5 py-0.5 text-[9px] font-semibold hover:bg-slate-100"
                      >
                        {item.status}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
