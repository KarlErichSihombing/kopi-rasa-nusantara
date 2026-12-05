"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AREAS,
  auditItems,
  initialStatus,
  type Finding,
  type ItemKey,
  type ItemStatus,
  type Sensor,
} from "@/data/audit";
import SensorLog from "./SensorLog";
import FindingsList from "./FindingsList";

type ItemState = Record<ItemKey, { status: ItemStatus; note: string }>;
type Errors = Partial<Record<"date" | "time", string>>;

const fromStatus = (s: (key: ItemKey) => ItemStatus): ItemState =>
  Object.fromEntries(
    auditItems.map((i) => [i.key, { status: s(i.key), note: "" }])
  ) as ItemState;

const demoState = () => fromStatus((k) => initialStatus[k]);
const cleanState = () => fromStatus(() => "ok");

const fieldClass =
  "mt-1.5 w-full rounded-xl border bg-white px-3 py-2.5 text-[11px] text-ink outline-none transition focus:border-ink";

type Props = {
  auditors: string[];
  initialFindings: Finding[];
  sensor: Sensor;
};

export default function AuditView({ auditors, initialFindings, sensor }: Props) {
  const [area, setArea] = useState(AREAS[0]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [auditor, setAuditor] = useState(auditors[0]);
  const [items, setItems] = useState<ItemState>(demoState);
  const [errors, setErrors] = useState<Errors>({});
  const [findings, setFindings] = useState<Finding[]>(initialFindings);
  const [notice, setNotice] = useState<string | null>(null);

  function toggle(key: ItemKey) {
    setItems((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        status: prev[key].status === "ok" ? "action" : "ok",
      },
    }));
  }

  function setNote(key: ItemKey, note: string) {
    setItems((prev) => ({ ...prev, [key]: { ...prev[key], note } }));
  }

  function saveDraft() {
    setNotice("Draft audit disimpan.");
  }

  function finish() {
    const next: Errors = {};
    if (!date) next.date = "Tanggal wajib diisi.";
    if (!time) next.time = "Waktu wajib diisi.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const found: Finding[] = auditItems
      .filter((i) => items[i.key].status === "action")
      .map((i) => ({
        id: `${Date.now()}-${i.key}`,
        location: area,
        description: items[i.key].note.trim() || `${i.name} perlu tindakan`,
        severity: i.severity,
      }));

    setFindings((prev) => [...found, ...prev]);
    setNotice(
      found.length > 0
        ? `Audit selesai: ${found.length} temuan dicatat.`
        : "Audit selesai: semua item sesuai standar."
    );

    setDate("");
    setTime("");
    setItems(cleanState());
  }

  const border = (err?: string) => (err ? "border-rose-300" : "border-line");

  return (
    <>
      {notice && (
        <p
          role="status"
          className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[11px] font-semibold text-emerald-700"
        >
          {notice}
        </p>
      )}

      <div className="mt-6 grid items-start gap-4 xl:grid-cols-[1.7fr_1fr]">
        <section
          id="form-audit"
          className="scroll-mt-6 min-w-0 rounded-2xl border border-line bg-white"
        >
          <div className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="area" className="text-[10px] font-semibold text-slate-600">
                Area audit
              </label>
              <div className="relative">
                <select
                  id="area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className={cn(fieldClass, "appearance-none pr-8", "border-line")}
                >
                  {AREAS.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            <div>
              <label htmlFor="audit-date" className="text-[10px] font-semibold text-slate-600">
                Tanggal
              </label>
              <input
                id="audit-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={cn(fieldClass, border(errors.date))}
              />
              {errors.date && (
                <p className="mt-1 text-[10px] text-rose-600">{errors.date}</p>
              )}
            </div>

            <div>
              <label htmlFor="audit-time" className="text-[10px] font-semibold text-slate-600">
                Waktu audit
              </label>
              <input
                id="audit-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className={cn(fieldClass, border(errors.time))}
              />
              {errors.time && (
                <p className="mt-1 text-[10px] text-rose-600">{errors.time}</p>
              )}
            </div>

            <div>
              <label htmlFor="auditor" className="text-[10px] font-semibold text-slate-600">
                Auditor
              </label>
              <div className="relative">
                <select
                  id="auditor"
                  value={auditor}
                  onChange={(e) => setAuditor(e.target.value)}
                  className={cn(fieldClass, "appearance-none pr-8", "border-line")}
                >
                  {auditors.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-y border-line text-[9px] uppercase tracking-[0.15em] text-slate-400">
                  <th className="px-5 py-3 font-semibold">Item pemeriksaan</th>
                  <th className="py-3 font-semibold">Standar</th>
                  <th className="px-5 py-3 text-right font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {auditItems.map((item) => {
                  const state = items[item.key];
                  const ok = state.status === "ok";
                  return (
                    <tr key={item.key} className="border-b border-line last:border-0">
                      <td className="px-5 py-4">
                        <p className="text-[12px] font-bold">{item.name}</p>
                        <input
                          value={state.note}
                          onChange={(e) => setNote(item.key, e.target.value)}
                          aria-label={`Catatan ${item.name}`}
                          placeholder="Tambahkan catatan..."
                          className="mt-1.5 w-full min-w-[160px] border-0 border-b border-line bg-transparent pb-1 text-[10px] outline-none placeholder:text-slate-400 focus:border-ink"
                        />
                      </td>
                      <td className="py-4 pr-4 text-[10px] text-slate-500">
                        {item.standard}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => toggle(item.key)}
                          aria-pressed={!ok}
                          title="Klik untuk mengubah status"
                          className={cn(
                            "w-[110px] rounded-xl border px-3 py-2 text-[10px] font-semibold transition",
                            ok
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                              : "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                          )}
                        >
                          {ok ? "Sesuai" : "Perlu tindakan"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-line p-4">
            <button
              type="button"
              onClick={saveDraft}
              className="rounded-xl border border-line px-4 py-2.5 text-[11px] font-semibold transition hover:bg-slate-50"
            >
              Simpan draft
            </button>
            <button
              type="button"
              onClick={finish}
              className="flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-[11px] font-semibold text-white transition hover:bg-ink-soft"
            >
              <Check className="size-3.5" />
              Selesaikan audit
            </button>
          </div>
        </section>

        <div className="space-y-4">
          <SensorLog sensor={sensor} />
          <FindingsList findings={findings} />
        </div>
      </div>
    </>
  );
}