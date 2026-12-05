export type ItemKey = "lighting" | "music" | "layout" | "outlet" | "cleanliness";
export type ItemStatus = "ok" | "action";
export type Severity = "medium" | "high";

export type AuditItem = {
  key: ItemKey;
  name: string;
  standard: string;
  severity: Severity; // tingkat temuan kalau item ini "Perlu tindakan"
};

export type Finding = {
  id: string;
  location: string;
  description: string;
  severity: Severity;
};

export type Sensor = { noise: number[]; lux: number[] }; // 13 titik, 08.00–20.00

export const AREAS = ["Indoor WFC", "Zona B", "Semi-outdoor", "Area kasir"];

export const auditItems: AuditItem[] = [
  { key: "lighting", name: "Pencahayaan", standard: "Putih terang · ≥ 300 lux", severity: "medium" },
  { key: "music", name: "Kondisi musik", standard: "Volume nyaman · ≤ 55 dB", severity: "high" },
  { key: "layout", name: "Tata letak", standard: "Jalur sirkulasi bebas", severity: "medium" },
  { key: "outlet", name: "Stopkontak", standard: "Semua titik berfungsi", severity: "high" },
  { key: "cleanliness", name: "Kebersihan", standard: "Meja dan lantai bersih", severity: "medium" },
];

// Kondisi awal form, sama seperti di desain
export const initialStatus: Record<ItemKey, ItemStatus> = {
  lighting: "ok",
  music: "ok",
  layout: "action",
  outlet: "ok",
  cleanliness: "action",
};

export const extraAuditors: Record<string, string[]> = {
  malang: ["Bagas Setiawan"],
  surabaya: ["Intan Permatasari"],
  batu: ["Yusuf Ramadhan"],
};

export const findingsByBranch: Record<string, Finding[]> = {
  malang: [
    { id: "m1", location: "Meja 04", description: "Lampu terlalu redup", severity: "medium" },
    { id: "m2", location: "Zona B", description: "Noise > 55 dB selama 18 menit", severity: "high" },
    { id: "m3", location: "Meja 08", description: "Stopkontak tidak berfungsi", severity: "high" },
  ],
  surabaya: [
    { id: "s1", location: "Meja 03", description: "Lampu berkedip", severity: "medium" },
    { id: "s2", location: "Zona A", description: "Noise > 55 dB selama 25 menit", severity: "high" },
    { id: "s3", location: "Meja 11", description: "Stopkontak tidak berfungsi", severity: "high" },
  ],
  batu: [
    { id: "b1", location: "Meja 02", description: "Meja belum dibersihkan", severity: "medium" },
    { id: "b2", location: "Zona C", description: "Musik terlalu keras", severity: "high" },
  ],
};

export const sensorByBranch: Record<string, Sensor> = {
  malang: {
    noise: [38, 40, 42, 46, 50, 52, 48, 44, 41, 45, 49, 47, 43], // rata-rata 45 dB
    lux: [310, 330, 360, 390, 410, 380, 350, 330, 320, 340, 370, 360, 300], // rata-rata 350 lux
  },
  surabaya: {
    noise: [42, 44, 47, 52, 56, 58, 54, 50, 46, 49, 53, 51, 47],
    lux: [280, 300, 330, 360, 380, 350, 320, 300, 290, 310, 340, 330, 270],
  },
  batu: {
    noise: [34, 36, 38, 41, 44, 46, 43, 40, 37, 40, 43, 41, 38],
    lux: [340, 360, 390, 420, 440, 410, 380, 360, 350, 370, 400, 390, 330],
  },
};