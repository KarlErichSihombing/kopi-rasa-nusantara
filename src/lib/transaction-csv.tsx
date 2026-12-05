import { verify, type PayStatus, type Transaction } from "@/data/transactions";

const STATUSES: PayStatus[] = ["paid", "pending", "refund"];

export function parseTransactionsCsv(
  text: string,
  branch: string,
  existing: Set<string>
) {
  const rows: Transaction[] = [];
  const errors: string[] = [];
  const seen = new Set(existing);

  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  lines.forEach((line, i) => {
    const cells = line.split(",").map((c) => c.trim());
    if (i === 0 && cells[0].toLowerCase() === "nomor_struk") return; // header

    const [invoice, customerRaw = "", date = "", amountRaw = "", statusRaw = "paid"] = cells;
    const label = `Baris ${i + 1}`;
    const amount = Number(amountRaw);
    const status = statusRaw.toLowerCase() as PayStatus;

    if (!invoice) {
      errors.push(`${label}: nomor struk kosong`);
      return;
    }
    if (seen.has(invoice)) {
      errors.push(`${label}: ${invoice} sudah ada`);
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      errors.push(`${label}: tanggal harus yyyy-mm-dd`);
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      errors.push(`${label}: nominal tidak valid`);
      return;
    }
    if (!STATUSES.includes(status)) {
      errors.push(`${label}: status harus paid, pending, atau refund`);
      return;
    }

    const customerId = customerRaw ? customerRaw.toUpperCase() : "Guest";
    seen.add(invoice);
    rows.push({
      invoice,
      customerId: customerId === "GUEST" ? "Guest" : customerId,
      date,
      amount,
      status,
      verification: verify(customerId),
      branch,
    });
  });

  return { rows, errors };
}