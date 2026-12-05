"use client";

import { useMemo, useState } from "react";
import { Filter, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { branches } from "@/data/branches";
import {
  categoryLabel,
  type Category,
  type Customer,
  type VisitSession,
} from "@/data/customers";
import CategoryBadge from "./CategoryBadge";
import CustomerDetail from "./CustomerDetail";
import VisitSessions from "./VisitSessions";

const PAGE_SIZE = 5;

type Props = {
  branchSlug: string;
  customers: Customer[];
  sessions: VisitSession[];
};

const selectClass =
  "rounded-xl border border-line bg-white px-3 py-2.5 text-[11px] outline-none focus:border-ink";

export default function CustomersView({ branchSlug, customers, sessions }: Props) {
  const [tab, setTab] = useState<"customers" | "sessions">("customers");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | Category>("all");
  const [branch, setBranch] = useState<string>(branchSlug);
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return customers.filter((c) => {
      if (branch !== "all" && c.branch !== branch) return false;
      if (category !== "all" && c.category !== category) return false;
      if (!q) return true;
      return `${c.id} ${c.name} ${c.phone}`.toLowerCase().includes(q);
    });
  }, [customers, query, category, branch]);

  const filteredSessions = useMemo(() => {
    const ids = new Set(filtered.map((c) => c.id));
    return sessions.filter((s) => ids.has(s.customerId));
  }, [filtered, sessions]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const rows = filtered.slice(start, start + PAGE_SIZE);

  const selected =
    filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? null;

  const distribution = (["wfc", "regular", "risk"] as Category[]).map((key) => {
    const count = filtered.filter((c) => c.category === key).length;
    const percent = filtered.length ? Math.round((count / filtered.length) * 100) : 0;
    return { key, percent };
  });

  // Reset ke halaman 1 setiap filter berubah
  const withReset = <T,>(setter: (v: T) => void) => (v: T) => {
    setter(v);
    setPage(1);
  };

  return (
    <div className="mt-6 grid gap-4 xl:grid-cols-[1.9fr_1fr]">
      {/* Kiri: tabel */}
      <section className="min-w-0 rounded-2xl border border-line bg-white">
        <div className="flex gap-2 p-4">
          {(
            [
              ["customers", "Data pelanggan"],
              ["sessions", "Sesi kunjungan"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={cn(
                "rounded-lg px-3.5 py-2 text-[11px] font-semibold transition",
                tab === key
                  ? "bg-ink text-white"
                  : "text-slate-500 hover:bg-slate-100 hover:text-ink"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 px-4 pb-4">
          <div className="relative min-w-[200px] flex-1">
            <Search className="absolute left-3.5 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => withReset(setQuery)(e.target.value)}
              placeholder="Cari Customer ID, nama, atau WhatsApp..."
              className="w-full rounded-xl border border-line py-2.5 pl-10 pr-3 text-[11px] outline-none placeholder:text-slate-400 focus:border-ink"
            />
          </div>

          <select
            aria-label="Filter kategori"
            value={category}
            onChange={(e) => withReset(setCategory)(e.target.value as "all" | Category)}
            className={selectClass}
          >
            <option value="all">Semua kategori</option>
            {(Object.keys(categoryLabel) as Category[]).map((k) => (
              <option key={k} value={k}>
                {categoryLabel[k]}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter cabang"
            value={branch}
            onChange={(e) => withReset(setBranch)(e.target.value)}
            className={selectClass}
          >
            <option value="all">Semua cabang</option>
            {branches.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
              setBranch(branchSlug);
              setPage(1);
            }}
            className="flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-[11px] font-semibold transition hover:bg-slate-50"
          >
            <Filter className="size-3.5" />
            Filter
          </button>
        </div>

        {tab === "customers" ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-y border-line bg-slate-50/60 text-[9px] uppercase tracking-[0.15em] text-slate-400">
                    <th className="px-5 py-3 font-semibold">Customer ID</th>
                    <th className="py-3 font-semibold">Identitas</th>
                    <th className="py-3 font-semibold">Kontak</th>
                    <th className="py-3 font-semibold">Kunjungan</th>
                    <th className="py-3 font-semibold">Kategori</th>
                    <th className="px-5 py-3 font-semibold">Terakhir</th>
                  </tr>
                </thead>
                <tbody className="text-[11px]">
                  {rows.map((c) => (
                    <tr
                      key={c.id}
                      onClick={() => setSelectedId(c.id)}
                      className={cn(
                        "cursor-pointer border-b border-line transition last:border-0 hover:bg-slate-50",
                        selected?.id === c.id && "bg-slate-50"
                      )}
                    >
                      <td className="px-5 py-4 font-bold">{c.id}</td>
                      <td className="py-4 text-slate-600">{c.name}</td>
                      <td className="py-4 text-slate-500">{c.phone}</td>
                      <td className="py-4 text-slate-600">{c.visits}</td>
                      <td className="py-4">
                        <CategoryBadge category={c.category} />
                      </td>
                      <td className="px-5 py-4 text-slate-500">{c.lastVisit}</td>
                    </tr>
                  ))}
                  {rows.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-5 py-10 text-center text-slate-400">
                        Tidak ada pelanggan yang cocok.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between border-t border-line px-5 py-4">
              <p className="text-[10px] text-slate-400">
                {filtered.length === 0
                  ? "Menampilkan 0 pelanggan"
                  : `Menampilkan ${start + 1}–${start + rows.length} dari ${filtered.length} pelanggan`}
              </p>
              <div className="flex items-center gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setPage(currentPage - 1)}
                  className="px-3 py-2 text-[11px] font-semibold transition hover:text-muted disabled:cursor-not-allowed disabled:text-slate-300"
                >
                  Sebelumnya
                </button>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setPage(currentPage + 1)}
                  className="rounded-xl border border-line px-4 py-2 text-[11px] font-semibold transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent"
                >
                  Berikutnya
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="overflow-x-auto">
            <VisitSessions rows={filteredSessions} customers={customers} />
          </div>
        )}
      </section>

      {/* Kanan: detail + distribusi */}
      <div className="space-y-4">
        <CustomerDetail customer={selected} />

        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="text-[13px] font-extrabold">Distribusi kategori</h2>
          <div className="mt-4 space-y-4">
            {distribution.map(({ key, percent }) => (
              <div key={key}>
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-600">{categoryLabel[key]}</span>
                  <span className="font-bold">{percent}%</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-slate-700 transition-all"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}