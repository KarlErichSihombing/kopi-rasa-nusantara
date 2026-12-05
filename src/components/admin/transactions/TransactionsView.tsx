"use client";

import { useMemo, useState } from "react";
import {
  payLabel,
  verify,
  verifyLabel,
  type Transaction,
} from "@/data/transactions";
import TransactionForm from "./TransactionForm";
import TransactionsTable from "./TransactionsTable";

export default function TransactionsView({
  branchSlug,
  initial,
  knownInvoices,
}: {
  branchSlug: string;
  initial: Transaction[];
  knownInvoices: string[];
}) {
  const [items, setItems] = useState<Transaction[]>(initial);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [notice, setNotice] = useState<string | null>(null);

  // Gabungan nomor struk semua cabang + yang baru ditambahkan di sesi ini
  const existing = useMemo(
    () =>
      Array.from(
        new Set([
          ...knownInvoices.map((inv) => inv.trim().toUpperCase()),
          ...items.map((t) => t.invoice.trim().toUpperCase()),
        ])
      ),
    [knownInvoices, items]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((t) =>
      `${t.invoice} ${t.customerId} ${payLabel[t.status]} ${verifyLabel[t.verification]}`
        .toLowerCase()
        .includes(q)
    );
  }, [items, query]);

  function handleAdd(newItems: Transaction[], message: string) {
    setItems((prev) => [...newItems, ...prev]);
    setNotice(message);
  }

  function toggle(invoice: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(invoice)) next.delete(invoice);
      else next.add(invoice);
      return next;
    });
  }

  function validate(invoices: Set<string>) {
    setItems((prev) =>
      prev.map((t) =>
        invoices.has(t.invoice) ? { ...t, verification: verify(t.customerId) } : t
      )
    );
    setNotice(`${invoices.size} transaksi divalidasi.`);
    setSelected(new Set());
  }

  return (
    <>
      {notice && (
        <p
          role="status"
          className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[11px] font-semibold text-emerald-700"
        >
          {notice}
        </p>
      )}

      <div className="mt-6 grid items-start gap-4 xl:grid-cols-[minmax(300px,0.9fr)_1.6fr]">
        <TransactionForm
          branch={branchSlug}
          existing={existing}
          onAdd={handleAdd}
        />
        <TransactionsTable
          rows={filtered}
          query={query}
          onQuery={setQuery}
          selected={selected}
          onToggle={toggle}
          onValidateSelected={() =>
            validate(
              new Set(
                filtered
                  .filter((t) => selected.has(t.invoice))
                  .map((t) => t.invoice)
              )
            )
          }
          onValidateAll={() =>
            validate(new Set(filtered.map((t) => t.invoice)))
          }
        />
      </div>
    </>
  );
}