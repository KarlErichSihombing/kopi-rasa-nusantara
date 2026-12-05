export type Category = "wfc" | "regular" | "risk";

export type Customer = {
  id: string;
  name: string;
  phone: string;
  visits: number;
  category: Category;
  lastVisit: string;
  branch: string; // slug cabang
  monthVisits: number;
  dwellMin: number;
  spend: number; // rupiah
  prefs: string[];
};

export type VisitSession = {
  id: string;
  customerId: string;
  table: string;
  date: string;
  durationMin: number;
  status: "selesai" | "berjalan";
};

export const categoryLabel: Record<Category, string> = {
  wfc: "WFC Aktif",
  regular: "Reguler",
  risk: "At Risk",
};

export const customers: Customer[] = [
  // Malang
  { id: "WFC-8A21D4", name: "Nadia Putri", phone: "0812 •••• 4012", visits: 14, category: "wfc", lastVisit: "26 Mei 2025", branch: "malang", monthVisits: 4, dwellMin: 96, spend: 1240000, prefs: ["Zona tenang", "Meja dekat colokan", "Manual brew"] },
  { id: "WFC-119BF0", name: "Ardi Pranata", phone: "0857 •••• 9231", visits: 11, category: "wfc", lastVisit: "25 Mei 2025", branch: "malang", monthVisits: 3, dwellMin: 84, spend: 980000, prefs: ["Meja dekat colokan", "Espresso"] },
  { id: "REG-3C7AA2", name: "Kezia Anindya", phone: "0821 •••• 1180", visits: 8, category: "regular", lastVisit: "22 Mei 2025", branch: "malang", monthVisits: 2, dwellMin: 62, spend: 640000, prefs: ["Zona santai", "Teh"] },
  { id: "WFC-0F82E1", name: "Raka Wibowo", phone: "0813 •••• 7720", visits: 7, category: "risk", lastVisit: "08 Mei 2025", branch: "malang", monthVisits: 0, dwellMin: 70, spend: 520000, prefs: ["Zona tenang"] },
  { id: "REG-D902C1", name: "Mira Lestari", phone: "0819 •••• 5019", visits: 6, category: "regular", lastVisit: "18 Mei 2025", branch: "malang", monthVisits: 1, dwellMin: 55, spend: 430000, prefs: ["Meja dekat jendela"] },
  { id: "WFC-5B31A7", name: "Fajar Hidayat", phone: "0856 •••• 3304", visits: 9, category: "wfc", lastVisit: "24 Mei 2025", branch: "malang", monthVisits: 3, dwellMin: 90, spend: 870000, prefs: ["Zona tenang", "Cold brew"] },
  { id: "REG-77E0B9", name: "Salsa Maharani", phone: "0838 •••• 6642", visits: 4, category: "regular", lastVisit: "15 Mei 2025", branch: "malang", monthVisits: 1, dwellMin: 48, spend: 290000, prefs: ["Zona santai"] },
  { id: "WFC-2D94C3", name: "Bima Saputra", phone: "0877 •••• 2918", visits: 5, category: "risk", lastVisit: "03 Mei 2025", branch: "malang", monthVisits: 0, dwellMin: 66, spend: 380000, prefs: ["Meja dekat colokan"] },

  // Surabaya
  { id: "WFC-A140E8", name: "Rendy Kurniawan", phone: "0812 •••• 8841", visits: 16, category: "wfc", lastVisit: "26 Mei 2025", branch: "surabaya", monthVisits: 5, dwellMin: 102, spend: 1510000, prefs: ["Zona tenang", "Espresso"] },
  { id: "WFC-C7720B", name: "Putri Ayuningtyas", phone: "0813 •••• 1195", visits: 12, category: "wfc", lastVisit: "25 Mei 2025", branch: "surabaya", monthVisits: 4, dwellMin: 88, spend: 1120000, prefs: ["Meja dekat colokan"] },
  { id: "REG-19FA40", name: "Yoga Prasetyo", phone: "0852 •••• 4470", visits: 6, category: "regular", lastVisit: "20 Mei 2025", branch: "surabaya", monthVisits: 2, dwellMin: 58, spend: 460000, prefs: ["Teh", "Zona santai"] },
  { id: "WFC-E3085D", name: "Citra Dewanti", phone: "0878 •••• 7063", visits: 7, category: "risk", lastVisit: "06 Mei 2025", branch: "surabaya", monthVisits: 0, dwellMin: 74, spend: 540000, prefs: ["Zona tenang"] },
  { id: "REG-60B7D2", name: "Hendra Gunawan", phone: "0821 •••• 9926", visits: 5, category: "regular", lastVisit: "17 Mei 2025", branch: "surabaya", monthVisits: 1, dwellMin: 52, spend: 350000, prefs: ["Meja dekat jendela"] },
  { id: "WFC-8841AC", name: "Laras Wulandari", phone: "0857 •••• 5538", visits: 10, category: "wfc", lastVisit: "24 Mei 2025", branch: "surabaya", monthVisits: 3, dwellMin: 92, spend: 940000, prefs: ["Manual brew"] },

  // Batu
  { id: "WFC-4E19F6", name: "Dimas Ardiansyah", phone: "0819 •••• 3067", visits: 8, category: "wfc", lastVisit: "25 Mei 2025", branch: "batu", monthVisits: 3, dwellMin: 80, spend: 760000, prefs: ["Zona tenang", "Cold brew"] },
  { id: "REG-B2C581", name: "Ayu Ningrum", phone: "0838 •••• 2204", visits: 5, category: "regular", lastVisit: "21 Mei 2025", branch: "batu", monthVisits: 1, dwellMin: 50, spend: 320000, prefs: ["Teh"] },
  { id: "WFC-71D0A3", name: "Galih Permana", phone: "0856 •••• 8815", visits: 6, category: "wfc", lastVisit: "23 Mei 2025", branch: "batu", monthVisits: 2, dwellMin: 78, spend: 610000, prefs: ["Meja dekat colokan"] },
  { id: "REG-9A6E37", name: "Nanda Safitri", phone: "0877 •••• 6091", visits: 3, category: "risk", lastVisit: "05 Mei 2025", branch: "batu", monthVisits: 0, dwellMin: 45, spend: 210000, prefs: ["Zona santai"] },
  { id: "WFC-C5028B", name: "Reza Mahendra", phone: "0812 •••• 7350", visits: 7, category: "wfc", lastVisit: "26 Mei 2025", branch: "batu", monthVisits: 3, dwellMin: 85, spend: 690000, prefs: ["Espresso", "Zona tenang"] },
];

export const sessions: VisitSession[] = [
  { id: "WFC-8A21D4-S14", customerId: "WFC-8A21D4", table: "Meja 04", date: "26 Mei 2025", durationMin: 102, status: "selesai" },
  { id: "WFC-119BF0-S11", customerId: "WFC-119BF0", table: "Meja 02", date: "25 Mei 2025", durationMin: 88, status: "selesai" },
  { id: "WFC-5B31A7-S09", customerId: "WFC-5B31A7", table: "Meja 06", date: "24 Mei 2025", durationMin: 95, status: "selesai" },
  { id: "REG-3C7AA2-S08", customerId: "REG-3C7AA2", table: "Meja 03", date: "22 Mei 2025", durationMin: 60, status: "selesai" },
  { id: "REG-D902C1-S06", customerId: "REG-D902C1", table: "Meja 01", date: "18 Mei 2025", durationMin: 52, status: "selesai" },
  { id: "WFC-A140E8-S16", customerId: "WFC-A140E8", table: "Meja 05", date: "26 Mei 2025", durationMin: 110, status: "berjalan" },
  { id: "WFC-C7720B-S12", customerId: "WFC-C7720B", table: "Meja 08", date: "25 Mei 2025", durationMin: 84, status: "selesai" },
  { id: "WFC-4E19F6-S08", customerId: "WFC-4E19F6", table: "Meja 02", date: "25 Mei 2025", durationMin: 76, status: "selesai" },
  { id: "WFC-C5028B-S07", customerId: "WFC-C5028B", table: "Meja 04", date: "26 Mei 2025", durationMin: 82, status: "berjalan" },
];

export function formatRupiah(value: number) {
  if (value >= 1_000_000) {
    return `Rp${(value / 1_000_000).toFixed(2).replace(".", ",")} jt`;
  }
  return `Rp${Math.round(value / 1000)} rb`;
}