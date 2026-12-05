import { initials } from "@/lib/utils";
import { formatRupiah, type Customer } from "@/data/customers";

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line px-3.5 py-3">
      <p className="text-[9px] text-slate-400">{label}</p>
      <p className="mt-1.5 text-[16px] font-extrabold leading-none">{value}</p>
    </div>
  );
}

export default function CustomerDetail({ customer }: { customer: Customer | null }) {
  if (!customer) {
    return (
      <section className="rounded-2xl border border-line bg-white p-5">
        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          Detail pelanggan
        </p>
        <p className="mt-4 text-[12px] text-muted">
          Tidak ada pelanggan yang cocok dengan filter.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-line bg-white p-5">
      <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
        Detail pelanggan
      </p>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[18px] font-extrabold leading-tight">{customer.name}</h2>
          <p className="mt-1 text-[10px] text-slate-400">{customer.id}</p>
        </div>
        <div className="grid size-10 shrink-0 place-items-center rounded-full bg-slate-100 text-[11px] font-bold">
          {initials(customer.name)}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <Metric label="Total kunjungan" value={String(customer.visits)} />
        <Metric label="Kunjungan bulan ini" value={String(customer.monthVisits)} />
        <Metric label="Avg. dwell time" value={`${customer.dwellMin} min`} />
        <Metric label="Total belanja" value={formatRupiah(customer.spend)} />
      </div>

      <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
        Preferensi
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {customer.prefs.map((p) => (
          <span
            key={p}
            className="rounded-full border border-line px-3 py-1 text-[10px] text-slate-600"
          >
            {p}
          </span>
        ))}
      </div>
    </section>
  );
}