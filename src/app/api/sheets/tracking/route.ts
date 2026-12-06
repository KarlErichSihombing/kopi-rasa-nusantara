import { NextRequest, NextResponse } from "next/server";
import {
  appendSheetRow,
  ensureTrackingSheetExists,
  getSheetsConfig,
  readSheetValues,
  updateSheetCell,
} from "@/lib/google-sheets";

export async function POST(request: NextRequest) {
  const config = getSheetsConfig();
  if (!config.configured) {
    return NextResponse.json(
      { error: "Google Sheets belum dikonfigurasi di .env.local." },
      { status: 400 }
    );
  }

  try {
    const body = (await request.json()) as {
      branch?: string;
      description?: string;
      category?: string;
      table?: string;
      urgency?: string;
      costLabel?: string;
      pic?: string;
      status?: string;
    };

    const description = (body.description ?? "").trim();
    if (!description) {
      return NextResponse.json(
        { error: "Deskripsi masalah wajib diisi." },
        { status: 400 }
      );
    }

    await ensureTrackingSheetExists();
    const existing = await readSheetValues(config.trackingSheet, "A1:A");
    const nextNumber = Math.max(1, existing.length);
    const id = `IMP-${String(nextNumber).padStart(3, "0")}`;
    const updatedAt = new Date().toISOString();

    await appendSheetRow(config.trackingSheet, [
      id,
      body.branch || "Malang",
      description,
      body.category || "Fasilitas",
      body.table || "Meja 01",
      body.urgency || "Medium",
      body.costLabel || "Rp0",
      body.pic || "Tim Shift",
      body.status || "To Do",
      updatedAt,
    ]);

    return NextResponse.json({ ok: true, id, updatedAt });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal menyimpan tindakan perbaikan.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const config = getSheetsConfig();
  if (!config.configured) {
    return NextResponse.json(
      { error: "Google Sheets belum dikonfigurasi di .env.local." },
      { status: 400 }
    );
  }

  try {
    const body = (await request.json()) as {
      id?: string;
      status?: string;
    };

    const id = (body.id ?? "").trim();
    const status = (body.status ?? "").trim();
    if (!id || !status) {
      return NextResponse.json(
        { error: "ID dan status wajib diisi." },
        { status: 400 }
      );
    }

    await ensureTrackingSheetExists();
    const rows = await readSheetValues(config.trackingSheet, "A1:J");
    const rowIndex = rows.findIndex(
      (r, idx) => idx > 0 && (r[0] ?? "").trim() === id
    );

    if (rowIndex === -1) {
      return NextResponse.json(
        { error: `Tindakan dengan ID ${id} tidak ditemukan di Sheet.` },
        { status: 404 }
      );
    }

    const sheetRowNumber = rowIndex + 1;
    const updatedAt = new Date().toISOString();
    await updateSheetCell(
      config.trackingSheet,
      `I${sheetRowNumber}:J${sheetRowNumber}`,
      [[status, updatedAt]]
    );

    return NextResponse.json({ ok: true, id, status, updatedAt });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal memperbarui status perbaikan.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
