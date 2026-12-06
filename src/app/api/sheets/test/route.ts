import { NextResponse } from "next/server";
import {
  getSheetsConfig,
  getSpreadsheetMeta,
  readSheetValues,
} from "@/lib/google-sheets";

export async function GET() {
  const config = getSheetsConfig();
  if (!config.configured) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Environment variable GOOGLE_SHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, atau GOOGLE_PRIVATE_KEY belum diisi.",
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  }

  const started = Date.now();
  try {
    const meta = await getSpreadsheetMeta();
    const values = await readSheetValues(config.responsesSheet, "A1:M");
    const durationMs = Date.now() - started;

    return NextResponse.json(
      {
        ok: true,
        configured: true,
        title: meta.title,
        sheetNames: meta.sheetNames,
        responsesSheet: config.responsesSheet,
        trackingSheet: config.trackingSheet,
        rowCount: Math.max(0, values.length - 1),
        durationMs,
        checkedAt: new Date().toISOString(),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menghubungi Google Sheets API.";
    return NextResponse.json(
      { ok: false, configured: true, error: message },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
