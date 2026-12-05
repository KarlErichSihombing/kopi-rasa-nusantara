import SensorChart from "./SensorChart";
import type { Sensor } from "@/data/audit";

const avg = (values: number[]) =>
  Math.round(values.reduce((sum, v) => sum + v, 0) / values.length);

export default function SensorLog({ sensor }: { sensor: Sensor }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-[14px] font-extrabold">Log sensor ambience</h2>
          <p className="mt-1 text-[10px] text-slate-400">Hari ini · 08.00–20.00</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Live
        </span>
      </div>

      <div className="mt-4">
        <SensorChart noise={sensor.noise} lux={sensor.lux} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-50 p-3.5">
          <p className="text-[9px] text-slate-400">Rata-rata noise</p>
          <p className="mt-1.5 text-[18px] font-extrabold leading-none">
            {avg(sensor.noise)} dB
          </p>
        </div>
        <div className="rounded-xl bg-slate-50 p-3.5">
          <p className="text-[9px] text-slate-400">Rata-rata cahaya</p>
          <p className="mt-1.5 text-[18px] font-extrabold leading-none">
            {avg(sensor.lux)} lux
          </p>
        </div>
      </div>
    </section>
  );
}