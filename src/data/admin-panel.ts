export type AdminBranchSlug = "malang" | "surabaya" | "batu";

export type FeedbackRowStatus = "Prioritas" | "Perlu review" | "Dicatat";
export type AmbienceCondition = "Cukup" | "Perhatian" | "Baik";
export type UrgencyLevel = "High" | "Medium" | "Low";
export type ImprovementStatus = "To Do" | "In Progress" | "Done";

export type SurveyResponseItem = {
  id: string;
  time: string;
  table: string;
  category: string;
  rating: number;
  comment: string;
  status: FeedbackRowStatus;
};

export type AmbienceCategoryItem = {
  label: string;
  score: number;
  note: string;
  condition: AmbienceCondition;
  finding: string;
  recommendation: string;
};

export type ImprovementItem = {
  id: string;
  description: string;
  category: string;
  table: string;
  urgency: UrgencyLevel;
  costLabel: string;
  pic: string;
  status: ImprovementStatus;
};

export type TableItem = {
  number: string;
  name: string;
  score: number;
  issue: string;
  condition: string;
  priority: UrgencyLevel;
  focusLabel?: string;
};

export type BranchAdminData = {
  slug: AdminBranchSlug;
  city: string;
  label: string;
  totalResponses: number;
  responsesDelta: string;
  avgSatisfaction: string;
  satisfactionDelta: string;
  avgAmbience: string;
  ambienceTarget: string;
  totalComplaints: number;
  complaintsBadge: string;
  completenessBadge: string;
  bestCategory: string;
  bestCategoryScore: string;
  lowestCategory: string;
  lowestCategoryScore: string;
  trendWeeks: string[];
  trendResponses: number[];
  trendRatings: number[];
  ratingDistribution: { stars: number; count: number; pct: number }[];
  ambienceCategories: AmbienceCategoryItem[];
  ambienceSummaryBadge: string;
  insights: { number: string; text: string; priority: "High priority" | "Medium priority" }[];
  todayReview: { openCount: number; high: number; medium: number; done: number };
  responses: SurveyResponseItem[];
  improvements: ImprovementItem[];
  tables: TableItem[];
  syncHistory: { time: string; rows: string; duration: string; status: "Berhasil" }[];
};

const malangData: BranchAdminData = {
  slug: "malang",
  city: "Malang",
  label: "Cabang Malang",
  totalResponses: 286,
  responsesDelta: "+34 bulan ini",
  avgSatisfaction: "4,42 / 5",
  satisfactionDelta: "+0,18",
  avgAmbience: "4,18 / 5",
  ambienceTarget: "Target 4,30",
  totalComplaints: 37,
  complaintsBadge: "12 perlu tindak",
  completenessBadge: "86% lengkap",
  bestCategory: "Kenyamanan",
  bestCategoryScore: "4,30 / 5",
  lowestCategory: "Kebisingan",
  lowestCategoryScore: "3,90 / 5",
  trendWeeks: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8"],
  trendResponses: [24, 28, 34, 36, 42, 43, 49, 52],
  trendRatings: [21, 24, 28, 31, 35, 38, 42, 44],
  ratingDistribution: [
    { stars: 5, count: 124, pct: 43 },
    { stars: 4, count: 98, pct: 34 },
    { stars: 3, count: 42, pct: 15 },
    { stars: 2, count: 16, pct: 6 },
    { stars: 1, count: 6, pct: 2 },
  ],
  ambienceCategories: [
    {
      label: "Pencahayaan",
      score: 4.2,
      note: "Meja 04 perlu lampu tambahan",
      condition: "Cukup",
      finding: "Meja 04 lebih redup",
      recommendation: "Tambah task light",
    },
    {
      label: "Tingkat Kebisingan",
      score: 3.9,
      note: "Area luar memengaruhi Meja 07",
      condition: "Perhatian",
      finding: "Gangguan dari area luar",
      recommendation: "Evaluasi panel akustik",
    },
    {
      label: "Kenyamanan Meja",
      score: 4.3,
      note: "Stabilitas Meja 05 perlu dicek",
      condition: "Baik",
      finding: "Meja 05 sedikit bergoyang",
      recommendation: "Kencangkan kaki meja",
    },
    {
      label: "Fasilitas",
      score: 4.0,
      note: "Stopkontak Meja 08 prioritas",
      condition: "Cukup",
      finding: "Stopkontak Meja 08 rusak",
      recommendation: "Ganti modul stopkontak",
    },
    {
      label: "Kebersihan",
      score: 4.5,
      note: "Sudut kursi Meja 06 perlu dicek",
      condition: "Baik",
      finding: "Sudut kursi Meja 06",
      recommendation: "Perbarui checklist shift",
    },
  ],
  ambienceSummaryBadge: "Kebisingan 3,9",
  insights: [
    {
      number: "01",
      text: "Perbaiki stopkontak Meja 08 dalam 2 hari.",
      priority: "High priority",
    },
    {
      number: "02",
      text: "Tambahkan task light untuk Meja 04.",
      priority: "High priority",
    },
    {
      number: "03",
      text: "Uji solusi peredam dekat Meja 07.",
      priority: "Medium priority",
    },
  ],
  todayReview: { openCount: 3, high: 2, medium: 1, done: 4 },
  responses: [
    {
      id: "FDB-286",
      time: "Hari ini · 10.42",
      table: "Meja 08",
      category: "Fasilitas",
      rating: 2,
      comment: "Stopkontak sisi kanan tidak berfungsi.",
      status: "Prioritas",
    },
    {
      id: "FDB-285",
      time: "Hari ini · 10.18",
      table: "Meja 04",
      category: "Pencahayaan",
      rating: 3,
      comment: "Kurang terang untuk bekerja dengan laptop.",
      status: "Perlu review",
    },
    {
      id: "FDB-284",
      time: "Kemarin · 18.22",
      table: "Meja 07",
      category: "Kebisingan",
      rating: 3,
      comment: "Suara kendaraan cukup terdengar.",
      status: "Dicatat",
    },
    {
      id: "FDB-283",
      time: "Kemarin · 16.05",
      table: "Meja 05",
      category: "Kenyamanan Meja",
      rating: 3,
      comment: "Meja terasa sedikit bergoyang.",
      status: "Perlu review",
    },
    {
      id: "FDB-282",
      time: "Kemarin · 14.37",
      table: "Meja 02",
      category: "Fasilitas",
      rating: 5,
      comment: "Area nyaman dan fasilitas lengkap.",
      status: "Dicatat",
    },
  ],
  improvements: [
    {
      id: "IMP-014",
      description: "Stopkontak sisi kanan tidak berfungsi",
      category: "Fasilitas",
      table: "Meja 08",
      urgency: "High",
      costLabel: "Rp450.000",
      pic: "Bagas P.",
      status: "In Progress",
    },
    {
      id: "IMP-013",
      description: "Pencahayaan meja terlalu redup",
      category: "Pencahayaan",
      table: "Meja 04",
      urgency: "High",
      costLabel: "Rp750.000",
      pic: "Nadya S.",
      status: "To Do",
    },
    {
      id: "IMP-012",
      description: "Suara dari area luar mengganggu",
      category: "Kebisingan",
      table: "Meja 07",
      urgency: "Medium",
      costLabel: "Rp1.200.000",
      pic: "Luthfi H.",
      status: "To Do",
    },
    {
      id: "IMP-011",
      description: "Kaki meja tidak stabil",
      category: "Kenyamanan Meja",
      table: "Meja 05",
      urgency: "Medium",
      costLabel: "Rp180.000",
      pic: "Ririn A.",
      status: "Done",
    },
    {
      id: "IMP-010",
      description: "Pembersihan sudut kursi perlu ditingkatkan",
      category: "Kebersihan",
      table: "Meja 06",
      urgency: "Low",
      costLabel: "Rp0",
      pic: "Tim Shift",
      status: "Done",
    },
  ],
  tables: [
    {
      number: "01",
      name: "Meja 01",
      score: 4.6,
      issue: "Tidak ada isu dominan",
      condition: "Sangat Baik",
      priority: "Low",
    },
    {
      number: "02",
      name: "Meja 02",
      score: 4.5,
      issue: "Area kursi agak sempit",
      condition: "Baik",
      priority: "Low",
    },
    {
      number: "03",
      name: "Meja 03",
      score: 4.4,
      issue: "Pantulan cahaya sore",
      condition: "Baik",
      priority: "Low",
    },
    {
      number: "04",
      name: "Meja 04",
      score: 3.7,
      issue: "Lampu meja terlalu redup",
      condition: "Perlu Perhatian",
      priority: "High",
      focusLabel: "Prioritas awal #2",
    },
    {
      number: "05",
      name: "Meja 05",
      score: 4.3,
      issue: "Meja sedikit bergoyang",
      condition: "Baik",
      priority: "Medium",
    },
    {
      number: "06",
      name: "Meja 06",
      score: 4.2,
      issue: "Dekat jalur pelayanan",
      condition: "Baik",
      priority: "Medium",
    },
    {
      number: "07",
      name: "Meja 07",
      score: 4.0,
      issue: "Suara dari area luar",
      condition: "Cukup",
      priority: "Medium",
    },
    {
      number: "08",
      name: "Meja 08",
      score: 3.5,
      issue: "Stopkontak tidak berfungsi",
      condition: "Perlu Perbaikan",
      priority: "High",
      focusLabel: "Prioritas awal #1",
    },
  ],
  syncHistory: [
    { time: "10.45 WIB", rows: "12 respons", duration: "1,8 dtk", status: "Berhasil" },
    { time: "10.30 WIB", rows: "8 respons", duration: "1,4 dtk", status: "Berhasil" },
    { time: "10.15 WIB", rows: "5 respons", duration: "1,2 dtk", status: "Berhasil" },
  ],
};

const surabayaData: BranchAdminData = {
  ...malangData,
  slug: "surabaya",
  city: "Surabaya",
  label: "Cabang Surabaya",
  totalResponses: 241,
  responsesDelta: "+28 bulan ini",
  avgSatisfaction: "4,31 / 5",
  satisfactionDelta: "+0,12",
  avgAmbience: "4,08 / 5",
  totalComplaints: 42,
  complaintsBadge: "9 perlu tindak",
  completenessBadge: "84% lengkap",
  bestCategory: "Kebersihan",
  bestCategoryScore: "4,45 / 5",
  lowestCategory: "Kebisingan",
  lowestCategoryScore: "3,80 / 5",
  trendResponses: [20, 24, 29, 32, 37, 39, 43, 46],
  trendRatings: [19, 22, 25, 29, 32, 35, 38, 41],
  ambienceSummaryBadge: "Kebisingan 3,8",
  tables: malangData.tables.map((t) =>
    t.number === "04"
      ? { ...t, score: 3.8, issue: "AC kurang terasa di sudut" }
      : t.number === "08"
        ? { ...t, score: 3.6, issue: "Stopkontak longgar" }
        : t
  ),
};

const batuData: BranchAdminData = {
  ...malangData,
  slug: "batu",
  city: "Batu",
  label: "Cabang Batu",
  totalResponses: 198,
  responsesDelta: "+19 bulan ini",
  avgSatisfaction: "4,24 / 5",
  satisfactionDelta: "+0,09",
  avgAmbience: "3,98 / 5",
  totalComplaints: 45,
  complaintsBadge: "14 perlu tindak",
  completenessBadge: "81% lengkap",
  bestCategory: "Kenyamanan",
  bestCategoryScore: "4,25 / 5",
  lowestCategory: "Pencahayaan",
  lowestCategoryScore: "3,75 / 5",
  trendResponses: [16, 19, 23, 25, 29, 32, 35, 39],
  trendRatings: [17, 20, 22, 26, 28, 31, 34, 37],
  ambienceSummaryBadge: "Pencahayaan 3,8",
  tables: malangData.tables.map((t) =>
    t.number === "04"
      ? { ...t, score: 3.6, issue: "Lampu kuning terlalu redup" }
      : t.number === "08"
        ? { ...t, score: 3.4, issue: "Belum ada stopkontak aktif" }
        : t
  ),
};

export const adminBranchData: Record<AdminBranchSlug, BranchAdminData> = {
  malang: malangData,
  surabaya: surabayaData,
  batu: batuData,
};

export const adminBranchesList: { slug: AdminBranchSlug; name: string }[] = [
  { slug: "malang", name: "Malang" },
  { slug: "surabaya", name: "Surabaya" },
  { slug: "batu", name: "Batu" },
];
