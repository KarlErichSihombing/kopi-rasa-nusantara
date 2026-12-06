import { NextRequest, NextResponse } from "next/server";
import {
  getSheetsConfig,
  getSpreadsheetMeta,
  readSheetValues,
} from "@/lib/google-sheets";
import {
  buildLiveDashboardPayload,
  parseSurveyRows,
  parseTrackingRows,
  type BranchFilter,
  type PeriodFilter,
} from "@/lib/sheets-analytics";

function parseBranchParam(raw: string | null): BranchFilter {
  if (raw === "malang" || raw === "surabaya" || raw === "batu" || raw === "all") {
    return raw;
  }
  return "all";
}

function parsePeriodParam(raw: string | null): PeriodFilter {
  if (raw === "7d" || raw === "30d" || raw === "90d" || raw === "all") {
    return raw;
  }
  return "all";
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const branch = parseBranchParam(searchParams.get("branch"));
  const period = parsePeriodParam(searchParams.get("period"));

  const config = getSheetsConfig();
  if (!config.configured) {
    return NextResponse.json(
      {
        configured: false,
        error:
          "Kredensial Google Sheets Service Account belum diisi di .env.local (GOOGLE_SHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY).",
        syncedAt: "-",
        totalSheetRows: 0,
        branch,
        branchLabel: branch === "all" ? "Semua Cabang" : `Cabang ${branch}`,
        period,
        totalResponses: 0,
        avgSatisfaction: null,
        avgAmbience: null,
        totalComplaints: 0,
        needsActionCount: 0,
        completenessPct: 0,
        bestCategory: { name: "—", score: null },
        lowestCategory: { name: "—", score: null },
        trendWeeks: [],
        trendResponses: [],
        trendRatings: [],
        ratingDistribution: [5, 4, 3, 2, 1].map((stars) => ({
          stars,
          count: 0,
          pct: 0,
        })),
        ambienceCategories: [],
        insights: [],
        todayReview: { openCount: 0, high: 0, medium: 0, done: 0 },
        responses: [],
        tables: Array.from({ length: 8 }, (_, i) => {
          const num = String(i + 1).padStart(2, "0");
          return {
            number: num,
            name: `Meja ${num}`,
            responseCount: 0,
            score: null,
            issue: "Belum terhubung ke Google Sheets",
            condition: "Belum ada data",
            priority: null,
          };
        }),
        improvements: [],
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const meta = await getSpreadsheetMeta();
    const surveyValues = await readSheetValues(config.responsesSheet, "A1:M");
    const allSurveyRows = parseSurveyRows(surveyValues);

    let trackingValues: string[][] = [];
    if (meta.sheetNames.includes(config.trackingSheet)) {
      trackingValues = await readSheetValues(config.trackingSheet, "A1:J");
    }
    const allTrackingRows = parseTrackingRows(trackingValues);

    const payload = buildLiveDashboardPayload({
      allSurveyRows,
      allTrackingRows,
      branch,
      period,
      spreadsheetTitle: meta.title,
    });

    return NextResponse.json(payload, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal membaca data Google Sheets.";
    return NextResponse.json(
      { configured: true, error: message },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
