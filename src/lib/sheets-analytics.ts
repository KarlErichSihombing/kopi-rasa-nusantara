export type BranchFilter = "all" | "malang" | "surabaya" | "batu";
export type PeriodFilter = "all" | "7d" | "30d" | "90d";

export type FeedbackRowStatus = "Prioritas" | "Perlu review" | "Dicatat";
export type AmbienceCondition = "Cukup" | "Perhatian" | "Baik" | "Belum ada data";
export type UrgencyLevel = "High" | "Medium" | "Low";
export type ImprovementStatus = "To Do" | "In Progress" | "Done";

export type ParsedSurveyRow = {
  rowIndex: number;
  id: string;
  timestampRaw: string;
  date: Date | null;
  branch: string;
  branchSlug: "malang" | "surabaya" | "batu" | "other";
  tableNumber: string; // "01".."08"
  tableLabel: string; // "Meja 01".."Meja 08"
  purpose: string;
  firstVisit: string;
  lighting: number;
  noise: number;
  desk: number;
  facility: number;
  overall: number;
  ambienceAvg: number;
  discomfort: string;
  category: string;
  complaint: string;
  suggestion: string;
  displayComment: string;
  hasComplaint: boolean;
  status: FeedbackRowStatus;
};

export type AmbienceAspectSummary = {
  label: string;
  shortLabel: string;
  score: number | null;
  condition: AmbienceCondition;
  note: string;
  finding: string;
  recommendation: string;
  complaintCount: number;
};

export type TableSummary = {
  number: string;
  name: string;
  responseCount: number;
  score: number | null;
  issue: string;
  condition: string;
  priority: UrgencyLevel | null;
  focusLabel?: string;
};

export type ImprovementRecord = {
  id: string;
  branch: string;
  branchSlug: "malang" | "surabaya" | "batu" | "other";
  description: string;
  category: string;
  table: string;
  urgency: UrgencyLevel;
  costLabel: string;
  pic: string;
  status: ImprovementStatus;
  updatedAt: string;
};

export type LiveDashboardPayload = {
  configured: boolean;
  error?: string;
  spreadsheetTitle?: string;
  syncedAt: string;
  totalSheetRows: number;
  branch: BranchFilter;
  branchLabel: string;
  period: PeriodFilter;
  totalResponses: number;
  avgSatisfaction: number | null;
  avgAmbience: number | null;
  totalComplaints: number;
  needsActionCount: number;
  completenessPct: number;
  bestCategory: { name: string; score: number | null };
  lowestCategory: { name: string; score: number | null };
  trendWeeks: string[];
  trendResponses: number[];
  trendRatings: number[];
  ratingDistribution: { stars: number; count: number; pct: number }[];
  ambienceCategories: AmbienceAspectSummary[];
  insights: { number: string; text: string; priority: "High priority" | "Medium priority" }[];
  todayReview: { openCount: number; high: number; medium: number; done: number };
  responses: ParsedSurveyRow[];
  tables: TableSummary[];
  improvements: ImprovementRecord[];
};

function normalizeBranch(raw: string): { label: string; slug: "malang" | "surabaya" | "batu" | "other" } {
  const clean = raw.trim();
  const lower = clean.toLowerCase();
  if (lower.includes("malang")) return { label: "Malang", slug: "malang" };
  if (lower.includes("surabaya")) return { label: "Surabaya", slug: "surabaya" };
  if (lower.includes("batu")) return { label: "Batu", slug: "batu" };
  return { label: clean || "Lainnya", slug: "other" };
}

function normalizeTable(raw: string): { number: string; label: string } {
  const match = raw.match(/\d+/);
  const num = match ? match[0].padStart(2, "0") : "01";
  return { number: num, label: `Meja ${num}` };
}

function parseNumber(raw: string | undefined): number {
  const n = Number(String(raw ?? "").replace(",", ".").trim());
  return Number.isFinite(n) ? n : 0;
}

function parseTimestamp(raw: string): Date | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  // Format Google Forms default: M/D/YYYY H:mm:ss
  const m = trimmed.match(
    /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/
  );
  if (m) {
    const first = Number(m[1]);
    const second = Number(m[2]);
    const year = Number(m[3]);
    const hour = Number(m[4] ?? 0);
    const min = Number(m[5] ?? 0);
    const sec = Number(m[6] ?? 0);
    // Google Forms US locale outputs M/D/YYYY; if first > 12 treat as D/M/YYYY
    const month = first > 12 ? second - 1 : first - 1;
    const day = first > 12 ? first : second;
    const d = new Date(year, month, day, hour, min, sec);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  const parsed = new Date(trimmed);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function mapDiscomfortToCategory(
  discomfort: string,
  scores: { lighting: number; noise: number; desk: number; facility: number }
): string {
  const lower = discomfort.trim().toLowerCase();
  if (lower.includes("cahaya") || lower.includes("lampu")) return "Pencahayaan";
  if (lower.includes("suara") || lower.includes("musik") || lower.includes("bising")) {
    return "Kebisingan";
  }
  if (lower.includes("meja") || lower.includes("kursi")) return "Kenyamanan Meja";
  if (lower.includes("stopkontak") || lower.includes("fasilitas") || lower.includes("daya")) {
    return "Fasilitas";
  }
  if (lower.includes("bersih")) return "Kebersihan";
  if (lower && lower !== "tidak ada" && lower !== "-") return "Lainnya";

  // Jika "Tidak ada", ambil kategori dari skor terendah jika ada yang < 4, else Umum
  const entries = [
    { name: "Pencahayaan", val: scores.lighting },
    { name: "Kebisingan", val: scores.noise },
    { name: "Kenyamanan Meja", val: scores.desk },
    { name: "Fasilitas", val: scores.facility },
  ].filter((e) => e.val > 0);

  if (entries.length > 0) {
    entries.sort((a, b) => a.val - b.val);
    if (entries[0].val < 4) return entries[0].name;
  }
  return "Umum";
}

function isMeaningfulText(raw: string): boolean {
  const clean = raw.trim().toLowerCase();
  return Boolean(clean && clean !== "-" && clean !== "tidak ada" && clean !== "tidak");
}

export function formatShortDateTime(date: Date | null, fallback: string): string {
  if (!date) return fallback || "-";
  const d = date.getDate().toString().padStart(2, "0");
  const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const m = months[date.getMonth()];
  const hh = date.getHours().toString().padStart(2, "0");
  const mm = date.getMinutes().toString().padStart(2, "0");
  return `${d} ${m} · ${hh}.${mm}`;
}

export function parseSurveyRows(values: string[][]): ParsedSurveyRow[] {
  if (values.length <= 1) return [];

  return values.slice(1).reduce<ParsedSurveyRow[]>((acc, row, idx) => {
    const timestampRaw = (row[0] ?? "").trim();
    const branchRaw = (row[1] ?? "").trim();
    if (!timestampRaw && !branchRaw) return acc;

    const date = parseTimestamp(timestampRaw);
    const branchInfo = normalizeBranch(branchRaw);
    const tableInfo = normalizeTable(row[2] ?? "");
    const purpose = (row[3] ?? "").trim() || "-";
    const firstVisit = (row[4] ?? "").trim() || "-";

    const lighting = parseNumber(row[5]);
    const noise = parseNumber(row[6]);
    const desk = parseNumber(row[7]);
    const facility = parseNumber(row[8]);
    const overall = parseNumber(row[9]);

    const aspectValues = [lighting, noise, desk, facility].filter((v) => v > 0);
    const ambienceAvg =
      aspectValues.length > 0
        ? aspectValues.reduce((s, v) => s + v, 0) / aspectValues.length
        : overall;

    const discomfort = (row[10] ?? "").trim() || "Tidak ada";
    const complaint = (row[11] ?? "").trim();
    const suggestion = (row[12] ?? "").trim();

    const category = mapDiscomfortToCategory(discomfort, {
      lighting,
      noise,
      desk,
      facility,
    });

    const hasExplicitDiscomfort = isMeaningfulText(discomfort);
    const hasComplaintText = isMeaningfulText(complaint);
    const minScore = Math.min(
      ...[lighting, noise, desk, facility, overall].filter((v) => v > 0),
      5
    );
    const hasComplaint = hasExplicitDiscomfort || hasComplaintText || minScore <= 3;

    let status: FeedbackRowStatus = "Dicatat";
    if (minScore <= 2 || (hasExplicitDiscomfort && minScore <= 3)) {
      status = "Prioritas";
    } else if (hasComplaint) {
      status = "Perlu review";
    }

    const displayComment = hasComplaintText
      ? complaint
      : isMeaningfulText(suggestion)
        ? suggestion
        : hasExplicitDiscomfort
          ? `Keluhan: ${discomfort}`
          : "Tidak ada kendala";

    acc.push({
      rowIndex: idx + 2,
      id: `FDB-${String(idx + 1).padStart(3, "0")}`,
      timestampRaw,
      date,
      branch: branchInfo.label,
      branchSlug: branchInfo.slug,
      tableNumber: tableInfo.number,
      tableLabel: tableInfo.label,
      purpose,
      firstVisit,
      lighting,
      noise,
      desk,
      facility,
      overall,
      ambienceAvg,
      discomfort,
      category,
      complaint,
      suggestion,
      displayComment,
      hasComplaint,
      status,
    });

    return acc;
  }, []);
}

export function parseTrackingRows(values: string[][]): ImprovementRecord[] {
  if (values.length <= 1) return [];

  return values.slice(1).reduce<ImprovementRecord[]>((acc, row) => {
    const id = (row[0] ?? "").trim();
    const description = (row[2] ?? "").trim();
    if (!id && !description) return acc;

    const branchInfo = normalizeBranch(row[1] ?? "Malang");
    const rawUrgency = (row[5] ?? "Medium").trim();
    const urgency: UrgencyLevel =
      rawUrgency === "High" || rawUrgency === "Low" ? rawUrgency : "Medium";

    const rawStatus = (row[8] ?? "To Do").trim();
    const status: ImprovementStatus =
      rawStatus === "In Progress" || rawStatus === "Done" ? rawStatus : "To Do";

    acc.push({
      id: id || `IMP-${String(acc.length + 1).padStart(3, "0")}`,
      branch: branchInfo.label,
      branchSlug: branchInfo.slug,
      description,
      category: (row[3] ?? "Fasilitas").trim() || "Fasilitas",
      table: (row[4] ?? "Meja 01").trim() || "Meja 01",
      urgency,
      costLabel: (row[6] ?? "Rp0").trim() || "Rp0",
      pic: (row[7] ?? "-").trim() || "-",
      status,
      updatedAt: (row[9] ?? "").trim(),
    });

    return acc;
  }, []);
}

function scoreToCondition(score: number | null): AmbienceCondition {
  if (score === null) return "Belum ada data";
  if (score >= 4.3) return "Baik";
  if (score >= 4.0) return "Cukup";
  return "Perhatian";
}

function getWeekKey(date: Date): string {
  const year = date.getFullYear();
  const start = new Date(year, 0, 1);
  const diffDays = Math.floor((date.getTime() - start.getTime()) / 86_400_000);
  const week = Math.floor((diffDays + start.getDay()) / 7) + 1;
  return `${year}-W${String(week).padStart(2, "0")}`;
}

export function buildLiveDashboardPayload(params: {
  allSurveyRows: ParsedSurveyRow[];
  allTrackingRows: ImprovementRecord[];
  branch: BranchFilter;
  period: PeriodFilter;
  spreadsheetTitle?: string;
}): LiveDashboardPayload {
  const { allSurveyRows, allTrackingRows, branch, period, spreadsheetTitle } = params;
  const now = new Date();

  const daysLimit =
    period === "7d" ? 7 : period === "30d" ? 30 : period === "90d" ? 90 : null;

  const filtered = allSurveyRows.filter((row) => {
    if (branch !== "all" && row.branchSlug !== branch) return false;
    if (daysLimit !== null) {
      if (!row.date) return false;
      const diffMs = now.getTime() - row.date.getTime();
      if (diffMs < 0 || diffMs > daysLimit * 86_400_000) return false;
    }
    return true;
  });

  const sortedNewest = [...filtered].sort((a, b) => {
    const ta = a.date?.getTime() ?? 0;
    const tb = b.date?.getTime() ?? 0;
    return tb - ta || b.rowIndex - a.rowIndex;
  });

  const totalResponses = filtered.length;

  const overallScores = filtered.map((r) => r.overall).filter((v) => v > 0);
  const avgSatisfaction =
    overallScores.length > 0
      ? overallScores.reduce((s, v) => s + v, 0) / overallScores.length
      : null;

  const ambienceScores = filtered.map((r) => r.ambienceAvg).filter((v) => v > 0);
  const avgAmbience =
    ambienceScores.length > 0
      ? ambienceScores.reduce((s, v) => s + v, 0) / ambienceScores.length
      : null;

  const totalComplaints = filtered.filter((r) => r.hasComplaint).length;
  const needsActionCount = filtered.filter((r) => r.status === "Prioritas").length;

  const completeRows = filtered.filter(
    (r) =>
      r.lighting > 0 &&
      r.noise > 0 &&
      r.desk > 0 &&
      r.facility > 0 &&
      r.overall > 0
  ).length;
  const completenessPct =
    totalResponses > 0 ? Math.round((completeRows / totalResponses) * 100) : 0;

  const ratingDistribution = [5, 4, 3, 2, 1].map((stars) => {
    const count = filtered.filter((r) => Math.round(r.overall) === stars).length;
    const pct = totalResponses > 0 ? Math.round((count / totalResponses) * 100) : 0;
    return { stars, count, pct };
  });

  // Weekly trend from actual timestamps
  const weekMap = new Map<string, { count: number; ratingSum: number; ratingN: number }>();
  filtered.forEach((r) => {
    const key = r.date ? getWeekKey(r.date) : "Lainnya";
    const entry = weekMap.get(key) ?? { count: 0, ratingSum: 0, ratingN: 0 };
    entry.count += 1;
    if (r.overall > 0) {
      entry.ratingSum += r.overall;
      entry.ratingN += 1;
    }
    weekMap.set(key, entry);
  });

  const sortedWeeks = Array.from(weekMap.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-8);

  const trendWeeks = sortedWeeks.map((_, i) => `M${i + 1}`);
  const trendResponses = sortedWeeks.map(([, v]) => v.count);
  const trendRatings = sortedWeeks.map(([, v]) =>
    v.ratingN > 0 ? Number((v.ratingSum / v.ratingN).toFixed(2)) : 0
  );

  // Per-aspect ambience breakdown
  const aspectDefs = [
    {
      label: "Pencahayaan",
      shortLabel: "Pencahayaan",
      getter: (r: ParsedSurveyRow) => r.lighting,
      matchCategory: "Pencahayaan",
      defaultRec: "Evaluasi lampu / tambah task light",
    },
    {
      label: "Tingkat Kebisingan",
      shortLabel: "Kebisingan",
      getter: (r: ParsedSurveyRow) => r.noise,
      matchCategory: "Kebisingan",
      defaultRec: "Atur volume musik / evaluasi peredam",
    },
    {
      label: "Kenyamanan Meja",
      shortLabel: "Kenyamanan Meja",
      getter: (r: ParsedSurveyRow) => r.desk,
      matchCategory: "Kenyamanan Meja",
      defaultRec: "Periksa stabilitas meja dan kursi",
    },
    {
      label: "Fasilitas",
      shortLabel: "Fasilitas",
      getter: (r: ParsedSurveyRow) => r.facility,
      matchCategory: "Fasilitas",
      defaultRec: "Cek ketersediaan dan fungsi stopkontak",
    },
  ];

  const ambienceCategories: AmbienceAspectSummary[] = aspectDefs.map((def) => {
    const vals = filtered.map(def.getter).filter((v) => v > 0);
    const score =
      vals.length > 0 ? vals.reduce((s, v) => s + v, 0) / vals.length : null;
    const relatedComplaints = filtered.filter(
      (r) => r.category === def.matchCategory && r.hasComplaint
    );
    const topComplaint = relatedComplaints[0];
    const condition = scoreToCondition(score);

    return {
      label: def.label,
      shortLabel: def.shortLabel,
      score: score !== null ? Number(score.toFixed(2)) : null,
      condition,
      note:
        relatedComplaints.length > 0
          ? `${relatedComplaints.length} keluhan terkait ${def.shortLabel.toLowerCase()}`
          : score === null
            ? "Belum ada respons"
            : "Tidak ada keluhan dominan",
      finding: topComplaint
        ? `${topComplaint.tableLabel}: ${topComplaint.displayComment}`
        : score === null
          ? "Belum ada data survei"
          : "Kondisi stabil sesuai respons pelanggan",
      recommendation:
        condition === "Baik"
          ? "Pertahankan standar checklist shift"
          : def.defaultRec,
      complaintCount: relatedComplaints.length,
    };
  });

  const scoredAspects = ambienceCategories.filter((a) => a.score !== null);
  const sortedByScore = [...scoredAspects].sort(
    (a, b) => (b.score ?? 0) - (a.score ?? 0)
  );
  const bestCategory =
    sortedByScore.length > 0
      ? { name: sortedByScore[0].shortLabel, score: sortedByScore[0].score }
      : { name: "—", score: null };
  const lowestCategory =
    sortedByScore.length > 0
      ? {
          name: sortedByScore[sortedByScore.length - 1].shortLabel,
          score: sortedByScore[sortedByScore.length - 1].score,
        }
      : { name: "—", score: null };

  // 8 Tables summary (Meja 01..08)
  const tables: TableSummary[] = Array.from({ length: 8 }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    const name = `Meja ${num}`;
    const rowsForTable = filtered.filter((r) => r.tableNumber === num);
    if (rowsForTable.length === 0) {
      return {
        number: num,
        name,
        responseCount: 0,
        score: null,
        issue: "Belum ada respons survei",
        condition: "Belum ada data",
        priority: null,
      };
    }

    const avg =
      rowsForTable.reduce((s, r) => s + r.ambienceAvg, 0) / rowsForTable.length;
    const rounded = Number(avg.toFixed(1));
    const latestComplaint = rowsForTable.find((r) => r.hasComplaint);

    let priority: UrgencyLevel = "Low";
    let condition = "Sangat Baik";
    if (rounded < 3.8) {
      priority = "High";
      condition = rounded < 3.6 ? "Perlu Perbaikan" : "Perlu Perhatian";
    } else if (rounded < 4.3) {
      priority = "Medium";
      condition = rounded < 4.1 ? "Cukup" : "Baik";
    } else if (rounded < 4.6) {
      condition = "Baik";
    }

    return {
      number: num,
      name,
      responseCount: rowsForTable.length,
      score: rounded,
      issue: latestComplaint ? latestComplaint.displayComment : "Tidak ada isu dominan",
      condition,
      priority,
    };
  });

  // Mark top 2 lowest scoring tables that have data and score < 4.3 as initial focus
  const rankedTables = tables
    .filter((t) => t.score !== null)
    .sort((a, b) => (a.score ?? 5) - (b.score ?? 5));

  rankedTables.slice(0, 2).forEach((t, idx) => {
    if ((t.score ?? 5) < 4.3) {
      t.focusLabel = `Prioritas awal #${idx + 1}`;
    }
  });

  // Actionable insights derived from real lowest-scoring tables/aspects
  const insights: LiveDashboardPayload["insights"] = rankedTables
    .filter((t) => (t.score ?? 5) < 4.3)
    .slice(0, 3)
    .map((t, idx) => ({
      number: String(idx + 1).padStart(2, "0"),
      text: `${t.name} (skor ${t.score?.toFixed(1)}): ${t.issue}`,
      priority: t.priority === "High" ? "High priority" : "Medium priority",
    }));

  // Tracking improvements filtered by branch
  const improvements = allTrackingRows.filter(
    (item) => branch === "all" || item.branchSlug === branch
  );

  const openHigh = improvements.filter(
    (i) => i.status !== "Done" && i.urgency === "High"
  ).length;
  const openMedium = improvements.filter(
    (i) => i.status !== "Done" && i.urgency === "Medium"
  ).length;
  const doneCount = improvements.filter((i) => i.status === "Done").length;

  const branchLabel =
    branch === "all"
      ? "Semua Cabang"
      : branch === "malang"
        ? "Cabang Malang"
        : branch === "surabaya"
          ? "Cabang Surabaya"
          : "Cabang Batu";

  return {
    configured: true,
    spreadsheetTitle,
    syncedAt: formatShortDateTime(now, "Baru saja"),
    totalSheetRows: allSurveyRows.length,
    branch,
    branchLabel,
    period,
    totalResponses,
    avgSatisfaction: avgSatisfaction !== null ? Number(avgSatisfaction.toFixed(2)) : null,
    avgAmbience: avgAmbience !== null ? Number(avgAmbience.toFixed(2)) : null,
    totalComplaints,
    needsActionCount,
    completenessPct,
    bestCategory,
    lowestCategory,
    trendWeeks,
    trendResponses,
    trendRatings,
    ratingDistribution,
    ambienceCategories,
    insights,
    todayReview: {
      openCount: openHigh + openMedium,
      high: openHigh,
      medium: openMedium,
      done: doneCount,
    },
    responses: sortedNewest,
    tables,
    improvements,
  };
}
