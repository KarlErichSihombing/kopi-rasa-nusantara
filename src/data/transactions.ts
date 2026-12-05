export type PayStatus = "paid" | "pending" | "refund";
export type Verification = "valid" | "needs_id" | "unchecked";

export type Transaction = {
  invoice: string;
  customerId: string; // "Guest" kalau tidak ada ID pelanggan
  date: string; // format ISO: yyyy-mm-dd
  amount: number;
  status: PayStatus;
  verification: Verification;
  branch: string; // slug cabang
};

export const payLabel: Record<PayStatus, string> = {
  paid: "Paid",
  pending: "Pending",
  refund: "Refund",
};

export const verifyLabel: Record<Verification, string> = {
  valid: "Valid",
  needs_id: "Perlu ID",
  unchecked: "Belum dicek",
};

export const isGuest = (id: string) => !id || id.toLowerCase() === "guest";

// Aturan validasi (mock): transaksi tanpa ID pelanggan butuh ID dulu
export const verify = (customerId: string): Verification =>
  isGuest(customerId) ? "needs_id" : "valid";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`;
}

export function formatRp(value: number) {
  return `Rp${Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

export const transactions: Transaction[] = [
  // Malang
  { invoice: "INV-2605-184", customerId: "WFC-8A21D4", date: "2025-05-26", amount: 84000, status: "paid", verification: "valid", branch: "malang" },
  { invoice: "INV-2605-183", customerId: "WFC-119BF0", date: "2025-05-26", amount: 68000, status: "paid", verification: "valid", branch: "malang" },
  { invoice: "INV-2605-182", customerId: "Guest", date: "2025-05-26", amount: 42000, status: "paid", verification: "needs_id", branch: "malang" },
  { invoice: "INV-2605-181", customerId: "REG-3C7AA2", date: "2025-05-26", amount: 56000, status: "pending", verification: "unchecked", branch: "malang" },

  // Surabaya
  { invoice: "INV-2605-312", customerId: "WFC-A140E8", date: "2025-05-26", amount: 112000, status: "paid", verification: "valid", branch: "surabaya" },
  { invoice: "INV-2605-311", customerId: "WFC-C7720B", date: "2025-05-26", amount: 76000, status: "paid", verification: "valid", branch: "surabaya" },
  { invoice: "INV-2605-310", customerId: "Guest", date: "2025-05-25", amount: 38000, status: "paid", verification: "needs_id", branch: "surabaya" },
  { invoice: "INV-2605-309", customerId: "REG-19FA40", date: "2025-05-25", amount: 64000, status: "pending", verification: "unchecked", branch: "surabaya" },
  { invoice: "INV-2605-308", customerId: "WFC-8841AC", date: "2025-05-25", amount: 95000, status: "refund", verification: "unchecked", branch: "surabaya" },

  // Batu
  { invoice: "INV-2605-092", customerId: "WFC-4E19F6", date: "2025-05-26", amount: 72000, status: "paid", verification: "valid", branch: "batu" },
  { invoice: "INV-2605-091", customerId: "WFC-C5028B", date: "2025-05-26", amount: 58000, status: "paid", verification: "valid", branch: "batu" },
  { invoice: "INV-2605-090", customerId: "Guest", date: "2025-05-25", amount: 35000, status: "pending", verification: "unchecked", branch: "batu" },
];