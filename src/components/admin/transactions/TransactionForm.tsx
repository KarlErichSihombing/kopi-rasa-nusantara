"use client";

import { useRef, useState } from "react";
import { Check, FileUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { isGuest, payLabel, verify, type PayStatus, type Transaction } from "@/data/transactions";
import { parseTransactionsCsv } from "@/lib/transaction-csv";

type Props = {
  branch: string;
  existing: string[]; // nomor struk yang sudah ada (cek duplikat)
  onAdd: (items: Transaction[], message: string) => void;
};

type Errors = Partial<Record<"invoice" | "date" | "amount", string>>;

const inputClass =
  "mt-1.5 w-full rounded-xl border bg-white px-3.5 py-3 text-[12px] text-ink outline-none transition placeholder:text-slate-300 focus:border-ink";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-[11px] font-semibold text-slate-600">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-[10px] text-rose-600">{error}</p>}
    </div>
  );
}

export default function TransactionForm({ branch, existing, onAdd }: Props) {
  const [mode, setMode] = useState<"manual" | "import">("manual");

  // Input manual
  const [invoice, setInvoice] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState<PayStatus>("paid");
  const [errors, setErrors] = useState<Errors>({});

  // Impor data
  const [file, setFile] = useState<File | null>(null);
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  function submit(validate: boolean) {
    const next: Errors = {};
    const inv = invoice.trim();
    const nominal = Number(amount);

    if (!inv) next.invoice = "Nomor struk wajib diisi.";
    else if (existing.includes(inv)) next.invoice = "Nomor struk sudah ada.";
    if (!date) next.date = "Tanggal wajib diisi.";
    if (!amount || !(nominal > 0)) next.amount = "Nominal harus lebih dari 0.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const cid = isGuest(customerId.trim()) ? "Guest" : customerId.trim().toUpperCase();

    onAdd(
      [
        {
          invoice: inv,
          customerId: cid,
          date,
          amount: nominal,
          status,
          verification: validate ? verify(cid) : "unchecked",
          branch,
        },
      ],
      validate
        ? `Transaksi ${inv} disimpan dan divalidasi.`
        : `Transaksi ${inv} disimpan sebagai draft.`
    );

    setInvoice("");
    setCustomerId("");
    setDate("");
    setAmount("");
    setStatus("paid");
  }

  async function runImport() {
    if (!file) return;
    const text = await file.text();
    const { rows, errors: errs } = parseTransactionsCsv(text, branch, new Set(existing));
    setImportErrors(errs.slice(0, 4));

    if (rows.length > 0) {
      onAdd(rows, `${rows.length} transaksi diimpor dan divalidasi.`);
      setFile(null);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  const fieldBorder = (err?: string) => (err ? "border-rose-300" : "border-line");

  return (
    <section
      id="input-transaksi"
      className="scroll-mt-6 rounded-2xl border border-line bg-white p-4"
    >
      <div className="grid grid-cols-2 gap-1 rounded-xl border border-line p-1">
        {(
          [
            ["manual", "Input manual"],
            ["import", "Impor data"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setMode(key)}
            className={cn(
              "rounded-lg py-2.5 text-[11px] font-semibold transition",
              mode === key ? "bg-ink text-white" : "text-slate-500 hover:text-ink"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "manual" ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit(true);
          }}
          className="mt-5 space-y-4"
          noValidate
        >
          <Field id="invoice" label="Nomor struk" error={errors.invoice}>
            <input
              id="invoice"
              value={invoice}
              onChange={(e) => setInvoice(e.target.value)}
              placeholder="INV-2605-185"
              className={cn(inputClass, fieldBorder(errors.invoice))}
            />
          </Field>

          <Field id="customer" label="ID pelanggan">
            <input
              id="customer"
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              placeholder="WFC-8A21D4"
              className={cn(inputClass, "border-line")}
            />
            <p className="mt-1 text-[10px] text-slate-400">
              Kosongkan kalau pelanggan tidak teridentifikasi (Guest).
            </p>
          </Field>

          <Field id="date" label="Tanggal transaksi" error={errors.date}>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={cn(inputClass, fieldBorder(errors.date))}
            />
          </Field>

          <Field id="amount" label="Nominal transaksi" error={errors.amount}>
            <input
              id="amount"
              type="number"
              min={0}
              inputMode="numeric"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Rp 0"
              className={cn(inputClass, fieldBorder(errors.amount))}
            />
          </Field>

          <div className="flex items-center gap-3">
            <label htmlFor="status" className="text-[11px] font-semibold text-slate-600">
              Status transaksi
            </label>
            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value as PayStatus)}
              className="rounded-xl border border-line bg-white px-3 py-2.5 text-[11px] outline-none focus:border-ink"
            >
              {(Object.keys(payLabel) as PayStatus[]).map((k) => (
                <option key={k} value={k}>
                  {payLabel[k]}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => submit(false)}
              className="rounded-xl border border-line px-4 py-3 text-[11px] font-semibold transition hover:bg-slate-50"
            >
              Simpan draft
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-ink px-4 py-3 text-[11px] font-semibold text-white transition hover:bg-ink-soft"
            >
              <Check className="size-3.5" />
              Simpan &amp; validasi
            </button>
          </div>
        </form>
      ) : (
        <div className="mt-5 space-y-4">
          <label
            htmlFor="csv"
            className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-8 text-center transition hover:bg-slate-50"
          >
            <FileUp className="size-5 text-slate-400" />
            <span className="text-[12px] font-semibold">
              {file ? file.name : "Pilih file CSV"}
            </span>
            <span className="text-[10px] text-slate-400">
              Kolom: nomor_struk, customer_id, tanggal (yyyy-mm-dd), nominal, status
            </span>
          </label>
          <input
            id="csv"
            ref={fileRef}
            type="file"
            accept=".csv,text/csv"
            className="sr-only"
            onChange={(e) => {
              setFile(e.target.files?.[0] ?? null);
              setImportErrors([]);
            }}
          />

          {importErrors.length > 0 && (
            <ul className="space-y-1 rounded-xl bg-rose-50 p-3 text-[10px] text-rose-700">
              {importErrors.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          )}

          <button
            type="button"
            disabled={!file}
            onClick={runImport}
            className={cn(
              "flex items-center gap-2 rounded-xl px-4 py-3 text-[11px] font-semibold text-white transition",
              file ? "bg-ink hover:bg-ink-soft" : "cursor-not-allowed bg-slate-300"
            )}
          >
            <Check className="size-3.5" />
            Impor &amp; validasi
          </button>
        </div>
      )}
    </section>
  );
}