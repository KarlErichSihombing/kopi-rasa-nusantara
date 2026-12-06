import crypto from "node:crypto";

const SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SHEETS_API_BASE = "https://sheets.googleapis.com/v4/spreadsheets";

type TokenCache = {
  accessToken: string;
  expiresAt: number;
};

let cachedToken: TokenCache | null = null;

export function getSheetsConfig() {
  const sheetId = process.env.GOOGLE_SHEET_ID?.trim() ?? "";
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() ?? "";
  const rawKey = process.env.GOOGLE_PRIVATE_KEY ?? "";
  const privateKey = rawKey.replace(/\\n/g, "\n").trim();
  const responsesSheet =
    process.env.GOOGLE_RESPONSES_SHEET?.trim() || "Form Responses 1";
  const trackingSheet =
    process.env.GOOGLE_TRACKING_SHEET?.trim() || "Tracking_Perbaikan";

  const configured = Boolean(sheetId && clientEmail && privateKey);

  return {
    configured,
    sheetId,
    clientEmail,
    privateKey,
    responsesSheet,
    trackingSheet,
  };
}

function base64Url(input: string | Buffer) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getAccessToken(): Promise<string> {
  const { configured, clientEmail, privateKey } = getSheetsConfig();
  if (!configured) {
    throw new Error(
      "Kredensial Google Sheets belum dikonfigurasi di environment variables."
    );
  }

  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && cachedToken.expiresAt > now + 60) {
    return cachedToken.accessToken;
  }

  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64Url(
    JSON.stringify({
      iss: clientEmail,
      scope: SHEETS_SCOPE,
      aud: TOKEN_URL,
      exp: now + 3600,
      iat: now,
    })
  );

  const unsignedJwt = `${header}.${claim}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsignedJwt);
  signer.end();
  const signature = base64Url(signer.sign(privateKey));
  const assertion = `${unsignedJwt}.${signature}`;

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gagal autentikasi Google OAuth (${res.status}): ${errText}`);
  }

  const json = (await res.json()) as { access_token: string; expires_in?: number };
  cachedToken = {
    accessToken: json.access_token,
    expiresAt: now + (json.expires_in ?? 3500),
  };

  return json.access_token;
}

async function sheetsFetch(path: string, init?: RequestInit) {
  const token = await getAccessToken();
  const { sheetId } = getSheetsConfig();
  const res = await fetch(`${SHEETS_API_BASE}/${encodeURIComponent(sheetId)}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Google Sheets API error (${res.status}): ${body}`);
  }

  return res.json();
}

export async function getSpreadsheetMeta() {
  const data = (await sheetsFetch("?fields=properties.title,sheets.properties.title")) as {
    properties?: { title?: string };
    sheets?: { properties?: { title?: string } }[];
  };

  return {
    title: data.properties?.title ?? "Google Sheets",
    sheetNames: (data.sheets ?? [])
      .map((s) => s.properties?.title)
      .filter((t): t is string => Boolean(t)),
  };
}

export async function readSheetValues(sheetName: string, range = "A1:Z"): Promise<string[][]> {
  const fullRange = `'${sheetName.replace(/'/g, "''")}'!${range}`;
  const data = (await sheetsFetch(
    `/values/${encodeURIComponent(fullRange)}?valueRenderOption=FORMATTED_VALUE`
  )) as { values?: string[][] };

  return data.values ?? [];
}

export async function ensureTrackingSheetExists() {
  const { trackingSheet } = getSheetsConfig();
  const meta = await getSpreadsheetMeta();

  if (!meta.sheetNames.includes(trackingSheet)) {
    await sheetsFetch(":batchUpdate", {
      method: "POST",
      body: JSON.stringify({
        requests: [{ addSheet: { properties: { title: trackingSheet } } }],
      }),
    });

    await appendSheetRow(trackingSheet, [
      "ID",
      "Cabang",
      "Deskripsi Masalah",
      "Kategori",
      "Meja",
      "Urgensi",
      "Estimasi Biaya",
      "PIC",
      "Status",
      "Diperbarui",
    ]);
  }
}

export async function appendSheetRow(sheetName: string, row: string[]) {
  const fullRange = `'${sheetName.replace(/'/g, "''")}'!A:J`;
  return sheetsFetch(
    `/values/${encodeURIComponent(fullRange)}:append?valueInputOption=USER_ENTERED`,
    {
      method: "POST",
      body: JSON.stringify({ values: [row] }),
    }
  );
}

export async function updateSheetCell(
  sheetName: string,
  cellRange: string,
  values: string[][]
) {
  const fullRange = `'${sheetName.replace(/'/g, "''")}'!${cellRange}`;
  return sheetsFetch(
    `/values/${encodeURIComponent(fullRange)}?valueInputOption=USER_ENTERED`,
    {
      method: "PUT",
      body: JSON.stringify({ values }),
    }
  );
}
