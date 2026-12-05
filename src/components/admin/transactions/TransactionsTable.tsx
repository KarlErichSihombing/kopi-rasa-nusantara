"use client";

import { Check, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDate, formatRp, type Transaction } from "@/data/transactions";
import { PayBadge, VerifyBadge } from "./TransactionBadges";

type Props = {
  rows: Transaction[];
  query: string;
  onQuery: (v: string) => void;
  selected: Set<string>;
  onToggle: (invoice: string) => void;
  onValidateSelected: () => void;
  onValidateAll: () => void;
};

export default function TransactionsTable({
  rows,
  query,
  onQuery,
  selected,
  onToggle,
  onValidateSelected,
  onValidateAll,
}: Props) {
  const selectedCount = rows.filter((r) => selected.has(r.invoice)).length;

  return (
    <section className="min-w-0 rounded-2xl border border-line bg-white">
      <div className="flex items-start justify-between gap-4 p-5">
        <div>
          <h2 className="text-[14px] font-extrabold">Daftar transaksi</h2>
          <p className="mt-1 text-[10px] text-slate-400">
            Status transaksi dan hasil verifikasi data
          </p>
        </div>
        <div className="relative w-44">
          <Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Cari..."
            className="w-full rounded-xl border border-line py-2 pl-9 pr-3 text-[11px] outline-none focus:border-ink"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-y border-line bg-slate-50/60 text-[9px] uppercase tracking-[0.15em] text-slate-400">
              <th className="px-5 py-3 font-semibold">No. struk</th>
              <th className="py-3 font-semibold">Customer ID</th>
              <th className="py-3 font-semibold">Tanggal</th>
              <th className="py-3 font-semibold">Nominal</th>
              <th className="py-3 font-semibold">Status</th>
              <th className="px-5 py-3 font-semibold">Verifikasi</th>
            </tr>
          </thead>
          <tbody className="text-[11px]">
            {rows.map((t) => {
              const isSelected = selected.has(t.invoice);
              return (
                <tr
                  key={t.invoice}
                  tabIndex={0}
                  onClick={() => onToggle(t.invoice)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onToggle(t.invoice);
                    }
                  }}
                  className={cn(
                    "cursor-pointer border-b border-line transition last:border-0 hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:outline-none",
                    isSelected && "bg-slate-50"
                  )}
                >
                  <td className="px-5 py-4 font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="inline-block w-3">
                        {isSelected && <Check className="size-3 text-emerald-600" />}
                      </span>
                      {t.invoice}
                    </span>
                  </td>
                  <td className="py-4 text-slate-500">{t.customerId}</td>
                  <td className="py-4 text-slate-500">{formatDate(t.date)}</td>
                  <td className="py-4 text-slate-600">{formatRp(t.amount)}</td>
                  <td className="py-4">
                    <PayBadge status={t.status} />
                  </td>
                  <td className="px-5 py-4">
                    <VerifyBadge value={t.verification} />
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-slate-400">
                  Tidak ada transaksi yang cocok.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-line p-4">
        <button
          type="button"
          disabled={selectedCount === 0}
          onClick={onValidateSelected}
          className="rounded-xl border border-line px-4 py-2.5 text-[11px] font-semibold transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent"
        >
          Validasi terpilih{selectedCount > 0 ? ` (${selectedCount})` : ""}
        </button>
        <button
          type="button"
          disabled={rows.length === 0}
          onClick={onValidateAll}
          className="flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-[11px] font-semibold text-white transition hover:bg-ink-soft disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          <Check className="size-3.5" />
          Validasi semua
        </button>
      </div>
    </section>
  );
}