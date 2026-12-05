export type ActivityStatus = "review" | "valid" | "info" | "temuan";

export type Activity = {
  time: string;
  title: string;
  ref: string;
  status: ActivityStatus;
  statusLabel: string;
};

export type DashboardData = {
  stats: {
    key: "customers" | "visits" | "transactions" | "feedback" | "actions";
    value: string;
    label: string;
    sub: string;
  }[];
  activities: Activity[];
  ambience: { label: string; value: string; percent: number }[];
};

const malang: DashboardData = {
  stats: [
    { key: "customers", value: "428", label: "Pelanggan teridentifikasi", sub: "+32 bulan ini" },
    { key: "visits", value: "716", label: "Kunjungan bulan ini", sub: "23 hari ini" },
    { key: "transactions", value: "684", label: "Transaksi valid", sub: "95.5% terverifikasi" },
    { key: "feedback", value: "132", label: "Feedback ambience", sub: "Skor 4.6 / 5" },
    { key: "actions", value: "5", label: "Tindakan aktif", sub: "2 prioritas tinggi" },
  ],
  activities: [
    { time: "10.42", title: "Feedback ambience diterima", ref: "Meja 04", status: "review", statusLabel: "Perlu review" },
    { time: "10.31", title: "Transaksi tervalidasi", ref: "INV-2605-184", status: "valid", statusLabel: "Valid" },
    { time: "10.18", title: "Sesi kunjungan selesai", ref: "WFC-8A21D4", status: "info", statusLabel: "102 min" },
    { time: "09.55", title: "Audit meja dicatat", ref: "Meja 08", status: "temuan", statusLabel: "Temuan" },
  ],
  ambience: [
    { label: "Pencahayaan sesuai standar", value: "7 / 8 meja", percent: 87.5 },
    { label: "Stopkontak berfungsi", value: "13 / 15 titik", percent: 87 },
    { label: "Noise dalam batas ideal", value: "6,4 jam", percent: 80 },
    { label: "Tindakan selesai", value: "8 / 11", percent: 73 },
  ],
};

const surabaya: DashboardData = {
  stats: [
    { key: "customers", value: "612", label: "Pelanggan teridentifikasi", sub: "+48 bulan ini" },
    { key: "visits", value: "984", label: "Kunjungan bulan ini", sub: "34 hari ini" },
    { key: "transactions", value: "941", label: "Transaksi valid", sub: "96.2% terverifikasi" },
    { key: "feedback", value: "187", label: "Feedback ambience", sub: "Skor 4.4 / 5" },
    { key: "actions", value: "7", label: "Tindakan aktif", sub: "3 prioritas tinggi" },
  ],
  activities: [
    { time: "11.05", title: "Feedback ambience diterima", ref: "Meja 02", status: "review", statusLabel: "Perlu review" },
    { time: "10.50", title: "Transaksi tervalidasi", ref: "INV-2605-311", status: "valid", statusLabel: "Valid" },
    { time: "10.22", title: "Sesi kunjungan selesai", ref: "WFC-3B77E1", status: "info", statusLabel: "88 min" },
    { time: "09.40", title: "Audit meja dicatat", ref: "Meja 06", status: "temuan", statusLabel: "Temuan" },
  ],
  ambience: [
    { label: "Pencahayaan sesuai standar", value: "8 / 10 meja", percent: 80 },
    { label: "Stopkontak berfungsi", value: "17 / 20 titik", percent: 85 },
    { label: "Noise dalam batas ideal", value: "5,8 jam", percent: 72 },
    { label: "Tindakan selesai", value: "10 / 17", percent: 59 },
  ],
};

const batu: DashboardData = {
  stats: [
    { key: "customers", value: "236", label: "Pelanggan teridentifikasi", sub: "+18 bulan ini" },
    { key: "visits", value: "402", label: "Kunjungan bulan ini", sub: "14 hari ini" },
    { key: "transactions", value: "388", label: "Transaksi valid", sub: "94.8% terverifikasi" },
    { key: "feedback", value: "74", label: "Feedback ambience", sub: "Skor 4.7 / 5" },
    { key: "actions", value: "3", label: "Tindakan aktif", sub: "1 prioritas tinggi" },
  ],
  activities: [
    { time: "10.12", title: "Feedback ambience diterima", ref: "Meja 01", status: "review", statusLabel: "Perlu review" },
    { time: "09.58", title: "Transaksi tervalidasi", ref: "INV-2605-092", status: "valid", statusLabel: "Valid" },
    { time: "09.30", title: "Sesi kunjungan selesai", ref: "WFC-5C10A9", status: "info", statusLabel: "76 min" },
    { time: "09.05", title: "Audit meja dicatat", ref: "Meja 05", status: "temuan", statusLabel: "Temuan" },
  ],
  ambience: [
    { label: "Pencahayaan sesuai standar", value: "6 / 6 meja", percent: 100 },
    { label: "Stopkontak berfungsi", value: "10 / 11 titik", percent: 91 },
    { label: "Noise dalam batas ideal", value: "7,1 jam", percent: 88 },
    { label: "Tindakan selesai", value: "5 / 6", percent: 83 },
  ],
};

export const dashboardData: Record<string, DashboardData> = { malang, surabaya, batu };