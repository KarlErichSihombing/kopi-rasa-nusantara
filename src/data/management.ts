export type BranchTrendStatus = "naik" | "stabil" | "perlu-perhatian";
export type ComparisonStatus = "di-atas-target" | "mendekati-target" | "perlu-perhatian";
export type ActionPriority = "High" | "Medium" | "Low";
export type ActionStatus = "To Do" | "In Progress" | "Done";

export type BranchPerformance = {
  slug: "malang" | "surabaya" | "batu";
  name: string;
  rpr90: number;
  dwellTime: number;
  feedbackScore: number;
  actionsDonePct: number;
  customersN: number;
  trend: BranchTrendStatus;
  comparisonStatus: ComparisonStatus;
  insight: string;
  seriesRpr90: number[];
};

export type ManagementActionItem = {
  id: string;
  title: string;
  branch: "Malang" | "Surabaya" | "Batu";
  source: string;
  sourceType: "feedback" | "audit" | "sensor";
  priority: ActionPriority;
  pic: string;
  picInitial: string;
  status: ActionStatus;
  dueDate: string;
  costLabel: string;
  costValue: number;
};

export const branchPerformances: BranchPerformance[] = [
  {
    slug: "malang",
    name: "Malang",
    rpr90: 44.2,
    dwellTime: 76,
    feedbackScore: 4.7,
    actionsDonePct: 82,
    customersN: 428,
    trend: "naik",
    comparisonStatus: "di-atas-target",
    insight: "RPR90 tertinggi dan dwell time di atas target.",
    seriesRpr90: [35.0, 36.8, 38.2, 40.1, 41.4, 42.3, 43.4, 44.2],
  },
  {
    slug: "surabaya",
    name: "Surabaya",
    rpr90: 41.8,
    dwellTime: 69,
    feedbackScore: 4.5,
    actionsDonePct: 71,
    customersN: 396,
    trend: "stabil",
    comparisonStatus: "mendekati-target",
    insight: "Dwell time kurang 1 menit dari target.",
    seriesRpr90: [33.5, 34.9, 36.1, 37.8, 38.9, 39.8, 40.9, 41.8],
  },
  {
    slug: "batu",
    name: "Batu",
    rpr90: 39.6,
    dwellTime: 65,
    feedbackScore: 4.4,
    actionsDonePct: 64,
    customersN: 296,
    trend: "perlu-perhatian",
    comparisonStatus: "perlu-perhatian",
    insight: "Prioritaskan audit ambience dan tindakan fasilitas.",
    seriesRpr90: [31.2, 32.1, 33.4, 34.8, 36.0, 37.2, 38.5, 39.6],
  },
];

export const weeklyTrendLabels = ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8"];

export const dashboardWeeklyTrend = {
  rpr90: [34.2, 35.4, 37.6, 38.5, 40.3, 40.8, 42.1, 42.8],
  dwellTime: [53, 55, 58, 61, 65, 67, 70, 72],
};

export const managementActions: ManagementActionItem[] = [
  {
    id: "ACT-01",
    title: "Instalasi stopkontak dinding timur",
    branch: "Malang",
    source: "12 feedback",
    sourceType: "feedback",
    priority: "High",
    pic: "Nadya S.",
    picInitial: "N",
    status: "To Do",
    dueDate: "03 Jun 2025",
    costLabel: "Rp6,5 jt",
    costValue: 6_500_000,
  },
  {
    id: "ACT-02",
    title: "Ganti lampu meja 05–06",
    branch: "Malang",
    source: "Audit 24 Mei",
    sourceType: "audit",
    priority: "Medium",
    pic: "Bagas",
    picInitial: "B",
    status: "In Progress",
    dueDate: "29 Mei 2025",
    costLabel: "Rp1,2 jt",
    costValue: 1_200_000,
  },
  {
    id: "ACT-03",
    title: "Panel akustik zona B",
    branch: "Surabaya",
    source: "Sensor 58 dB",
    sourceType: "sensor",
    priority: "High",
    pic: "Luthfi H.",
    picInitial: "L",
    status: "In Progress",
    dueDate: "12 Jun 2025",
    costLabel: "Rp12 jt",
    costValue: 12_000_000,
  },
  {
    id: "ACT-04",
    title: "Kalibrasi thermostat",
    branch: "Batu",
    source: "8 feedback",
    sourceType: "feedback",
    priority: "Low",
    pic: "Arif P.",
    picInitial: "A",
    status: "Done",
    dueDate: "24 Mei 2025",
    costLabel: "Rp750 rb",
    costValue: 750_000,
  },
  {
    id: "ACT-05",
    title: "Tambah task light meja 02",
    branch: "Batu",
    source: "Audit 21 Mei",
    sourceType: "audit",
    priority: "Medium",
    pic: "Dina R.",
    picInitial: "D",
    status: "Done",
    dueDate: "22 Mei 2025",
    costLabel: "Rp950 rb",
    costValue: 950_000,
  },
];

export const evaluationBeforeAfter = [
  {
    label: "RPR90",
    before: "37,8%",
    after: "43,7%",
  },
  {
    label: "Dwell Time",
    before: "53 min",
    after: "72 min",
  },
  {
    label: "Feedback Score",
    before: "4,2",
    after: "4,6",
  },
  {
    label: "Keluhan fasilitas",
    before: "42",
    after: "19",
  },
];

export const evaluationMovTrend = {
  indexPrimary: [100, 103, 108, 111, 117, 119, 125, 128],
  indexBaseline: [100, 101, 104, 106, 109, 110, 113, 115],
};

export const evaluationSummary = {
  pencapaian:
    "RPR90, dwell time, dan feedback score meningkat setelah intervensi ambience.",
  kesenjangan:
    "Cabang Batu masih berada di bawah target pada tiga indikator utama.",
  rekomendasi:
    "Prioritaskan tindakan fasilitas Batu dan standardisasi audit mingguan.",
};

export const RENOVATION_BUDGET_CAP = 50_000_000;

export type CohortStatus = "matang" | "observasi";

export type CohortRow = {
  period: string;
  customers: number;
  repeatPurchases: number | null;
  status: CohortStatus;
  statusLabel: string;
  rpr90: string;
  ruleVersion: string;
};

export const cohortRows: CohortRow[] = [
  {
    period: "Jan 2025",
    customers: 184,
    repeatPurchases: 76,
    status: "matang",
    statusLabel: "Matang",
    rpr90: "41,3%",
    ruleVersion: "RPR90-v1.2",
  },
  {
    period: "Feb 2025",
    customers: 201,
    repeatPurchases: 88,
    status: "matang",
    statusLabel: "Matang",
    rpr90: "43,8%",
    ruleVersion: "RPR90-v1.2",
  },
  {
    period: "Mar 2025",
    customers: 228,
    repeatPurchases: 104,
    status: "matang",
    statusLabel: "Matang",
    rpr90: "45,6%",
    ruleVersion: "RPR90-v1.2",
  },
  {
    period: "Apr 2025",
    customers: 244,
    repeatPurchases: null,
    status: "observasi",
    statusLabel: "Hari ke-56",
    rpr90: "Menunggu",
    ruleVersion: "RPR90-v1.2",
  },
  {
    period: "Mei 2025",
    customers: 263,
    repeatPurchases: null,
    status: "observasi",
    statusLabel: "Hari ke-26",
    rpr90: "Menunggu",
    ruleVersion: "RPR90-v1.2",
  },
];

export const cohortRuleCards = [
  {
    title: "Denominator",
    description: "Pelanggan dengan transaksi pertama pada periode cohort.",
  },
  {
    title: "Numerator",
    description: "Pelanggan yang memiliki ≥1 transaksi ulang dalam 90 hari.",
  },
  {
    title: "Maturity",
    description: "Nilai final hanya muncul setelah seluruh periode observasi selesai.",
  },
];
