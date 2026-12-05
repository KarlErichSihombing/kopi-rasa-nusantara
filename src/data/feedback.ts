export type FeedbackStatus = "review" | "good" | "new" | "escalated";

export type Feedback = {
  id: string;
  date: string; // yyyy-mm-dd
  time: string; // hh:mm
  table: string;
  customerId: string; // "Guest" kalau tidak teridentifikasi
  light: number;
  outlet: number;
  music: number;
  comment: string;
  status: FeedbackStatus;
  branch: string; // slug cabang
};

export const statusLabel: Record<FeedbackStatus, string> = {
  review: "Perlu review",
  good: "Baik",
  new: "Baru",
  escalated: "Eskalasi",
};

// Tanggal "hari ini" untuk data mock (dipakai menghitung "minggu ini")
export const REF_DATE = "2025-05-26";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export function formatShortDate(iso: string) {
  const [, m, d] = iso.split("-");
  return `${Number(d)} ${MONTHS[Number(m) - 1]}`;
}

export const formatTime = (time: string) => time.replace(":", ".");

export const feedbacks: Feedback[] = [
  // Malang
  { id: "f1", date: "2025-05-26", time: "10:42", table: "Meja 04", customerId: "WFC-8A21D4", light: 3, outlet: 2, music: 4, comment: "Colokan sisi kiri longgar.", status: "review", branch: "malang" },
  { id: "f2", date: "2025-05-26", time: "10:18", table: "Meja 02", customerId: "WFC-119BF0", light: 5, outlet: 5, music: 5, comment: "Nyaman untuk meeting.", status: "good", branch: "malang" },
  { id: "f3", date: "2025-05-26", time: "09:54", table: "Meja 07", customerId: "Guest", light: 4, outlet: 3, music: 3, comment: "Musik sedikit keras.", status: "new", branch: "malang" },
  { id: "f4", date: "2025-05-25", time: "18:22", table: "Meja 08", customerId: "REG-3C7AA2", light: 2, outlet: 2, music: 4, comment: "Lampu dan stopkontak perlu dicek.", status: "escalated", branch: "malang" },
  { id: "f5", date: "2025-05-25", time: "15:40", table: "Meja 03", customerId: "WFC-5B31A7", light: 4, outlet: 4, music: 5, comment: "Suasana tenang, cocok untuk fokus.", status: "good", branch: "malang" },
  { id: "f6", date: "2025-05-25", time: "11:05", table: "Meja 05", customerId: "Guest", light: 3, outlet: 2, music: 3, comment: "Colokan di meja ini mati.", status: "review", branch: "malang" },
  { id: "f7", date: "2025-05-24", time: "16:30", table: "Meja 01", customerId: "REG-D902C1", light: 5, outlet: 4, music: 4, comment: "Tempat nyaman.", status: "good", branch: "malang" },
  { id: "f8", date: "2025-05-22", time: "13:12", table: "Meja 06", customerId: "WFC-2D94C3", light: 2, outlet: 3, music: 2, comment: "Terlalu gelap dan agak bising.", status: "review", branch: "malang" },

  // Surabaya
  { id: "f9", date: "2025-05-26", time: "11:20", table: "Meja 05", customerId: "WFC-A140E8", light: 4, outlet: 5, music: 4, comment: "Wi-Fi dan colokan lancar.", status: "good", branch: "surabaya" },
  { id: "f10", date: "2025-05-26", time: "10:02", table: "Meja 02", customerId: "Guest", light: 3, outlet: 3, music: 2, comment: "Musik terlalu keras.", status: "review", branch: "surabaya" },
  { id: "f11", date: "2025-05-25", time: "17:45", table: "Meja 09", customerId: "REG-19FA40", light: 2, outlet: 1, music: 3, comment: "Stopkontak rusak dua titik.", status: "escalated", branch: "surabaya" },
  { id: "f12", date: "2025-05-25", time: "14:10", table: "Meja 04", customerId: "WFC-C7720B", light: 5, outlet: 4, music: 5, comment: "Nyaman untuk kerja seharian.", status: "good", branch: "surabaya" },
  { id: "f13", date: "2025-05-24", time: "12:33", table: "Meja 07", customerId: "Guest", light: 4, outlet: 4, music: 3, comment: "Cukup baik.", status: "new", branch: "surabaya" },

  // Batu
  { id: "f14", date: "2025-05-26", time: "10:30", table: "Meja 03", customerId: "WFC-C5028B", light: 5, outlet: 5, music: 4, comment: "Tenang dan terang.", status: "good", branch: "batu" },
  { id: "f15", date: "2025-05-25", time: "16:05", table: "Meja 01", customerId: "Guest", light: 3, outlet: 4, music: 2, comment: "Musik agak mengganggu.", status: "new", branch: "batu" },
  { id: "f16", date: "2025-05-24", time: "13:48", table: "Meja 05", customerId: "WFC-4E19F6", light: 4, outlet: 5, music: 5, comment: "Mantap untuk kerja.", status: "good", branch: "batu" },
  { id: "f17", date: "2025-05-23", time: "09:15", table: "Meja 02", customerId: "REG-B2C581", light: 2, outlet: 3, music: 3, comment: "Lampu terlalu redup.", status: "review", branch: "batu" },
];