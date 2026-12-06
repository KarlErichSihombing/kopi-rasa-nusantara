"use client";

import { useState } from "react";
import { Check, FileSpreadsheet } from "lucide-react";
import { adminBranchesList, type AdminBranchSlug } from "@/data/admin-panel";
import { useAdminBranch } from "./BranchContext";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[12px] text-ink outline-none focus:border-ink";

export default function SettingsView() {
  const { branch, setBranch, data } = useAdminBranch();
  const [fullName, setFullName] = useState("Nadya Salsabila");
  const [email, setEmail] = useState("nadya@kopirasa.id");
  const [activeBranch, setActiveBranch] = useState<AdminBranchSlug>(branch);
  const [highPriorityAlert, setHighPriorityAlert] = useState(true);
  const [testNotice, setTestNotice] = useState<string | null>(null);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  function handleTestConnection() {
    setTestNotice("Koneksi Google Sheets (Demo) berhasil diverifikasi.");
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setBranch(activeBranch);
    setSaveNotice("Pengaturan profil dan cabang aktif berhasil disimpan.");
  }

  return (
    <div className="mt-6 grid gap-4 xl:grid-cols-[1.35fr_1fr]">
      <div className="space-y-4">
        <section className="rounded-2xl border border-line bg-white p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                <FileSpreadsheet className="size-5" />
              </div>
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Sumber data survei
                </p>
                <h2 className="mt-0.5 text-[16px] font-extrabold">
                  Google Sheets
                </h2>
                <p className="text-[11px] text-slate-400">
                  Respons Ambience Kopi Rasa Nusantara
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[10px] font-semibold text-emerald-700">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Terhubung · Demo
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-3.5">
              <p className="text-[9px] text-slate-400">Terakhir sinkron</p>
              <p className="mt-1 text-[12px] font-bold">Hari ini, 10.45 WIB</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3.5">
              <p className="text-[9px] text-slate-400">Jumlah baris</p>
              <p className="mt-1 text-[12px] font-bold">
                {data.totalResponses} respons
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3.5">
              <p className="text-[9px] text-slate-400">Frekuensi</p>
              <p className="mt-1 text-[12px] font-bold">Setiap 15 menit</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-white p-4">
            <div>
              <p className="text-[12px] font-bold">Koneksi sehat</p>
              <p className="mt-0.5 text-[10px] text-slate-400">
                {testNotice ?? "0 kegagalan sinkronisasi hari ini"}
              </p>
            </div>

            <button
              type="button"
              onClick={handleTestConnection}
              className="flex items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 py-2 text-[11px] font-semibold transition hover:bg-slate-50"
            >
              <Check className="size-3.5" />
              Uji koneksi
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="text-[14px] font-bold">Riwayat sinkronisasi</h2>
          <p className="mt-0.5 text-[10px] text-slate-400">Aktivitas terbaru</p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-[11px]">
              <thead>
                <tr className="border-b border-line text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  <th className="py-2.5 pr-4">Waktu</th>
                  <th className="px-4 py-2.5">Data Masuk</th>
                  <th className="px-4 py-2.5">Durasi</th>
                  <th className="py-2.5 pl-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.syncHistory.map((row) => (
                  <tr key={row.time} className="hover:bg-slate-50/70">
                    <td className="py-3.5 pr-4 font-bold">{row.time}</td>
                    <td className="px-4 py-3.5 text-slate-600">{row.rows}</td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {row.duration}
                    </td>
                    <td className="py-3.5 pl-4">
                      <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[9px] font-semibold text-emerald-700">
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-line bg-white p-5">
        <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-400">
          Profil admin
        </p>

        <div className="mt-4 flex items-center gap-3.5 border-b border-line pb-5">
          <div className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-[13px] font-bold text-white">
            NS
          </div>
          <div>
            <p className="text-[14px] font-extrabold">{fullName}</p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Admin Cabang · {data.city}
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="st-name"
              className="text-[11px] font-semibold text-slate-600"
            >
              Nama lengkap
            </label>
            <input
              id="st-name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={fieldClass}
            />
          </div>

          <div>
            <label
              htmlFor="st-email"
              className="text-[11px] font-semibold text-slate-600"
            >
              Email
            </label>
            <input
              id="st-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={fieldClass}
            />
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="st-branch"
              className="shrink-0 text-[11px] font-semibold text-slate-600"
            >
              Cabang aktif
            </label>
            <select
              id="st-branch"
              value={activeBranch}
              onChange={(e) =>
                setActiveBranch(e.target.value as AdminBranchSlug)
              }
              className="w-40 rounded-xl border border-line bg-white px-3 py-2 text-[11px] font-semibold outline-none focus:border-ink"
            >
              {adminBranchesList.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-line p-3.5">
            <div>
              <p className="text-[11px] font-bold">
                Notifikasi prioritas tinggi
              </p>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Kirim ringkasan saat ada keluhan urgent
              </p>
            </div>
            <input
              type="checkbox"
              checked={highPriorityAlert}
              onChange={(e) => setHighPriorityAlert(e.target.checked)}
              className="size-4 accent-ink"
            />
          </label>

          {saveNotice && (
            <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-semibold text-emerald-700">
              {saveNotice}
            </p>
          )}

          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-[11px] font-bold text-white transition hover:bg-ink-soft"
          >
            <Check className="size-3.5" />
            Simpan pengaturan
          </button>
        </form>
      </section>
    </div>
  );
}
