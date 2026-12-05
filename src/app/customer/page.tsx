import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import TableHeader from "@/components/customer/TableHeader";
import FacilityCard from "@/components/customer/FacilityCard";

type SearchParams = { table?: string };

const steps = [
  "Pastikan nomor meja dan cabang sudah sesuai.",
  "Pilih menu feedback ambience.",
  "Nilai tiga aspek lalu kirim feedback.",
];

const facilities = [
  { label: "Stop kontak", value: "2 titik aktif" },
  { label: "Pencahayaan", value: "350 lux · Ideal" },
  { label: "Kebisingan", value: "45 dB · Tenang" },
  { label: "Wi-Fi", value: "KOPIRASA_WFC" },
];

function Skeleton() {
  return (
    <main className="grid min-h-screen place-items-center p-4">
      <div className="h-[560px] w-full max-w-[370px] animate-pulse rounded-[28px] bg-slate-200" />
    </main>
  );
}

async function CustomerContent({
  searchParams,
}: {
  searchParams?: SearchParams | Promise<SearchParams>;
}) {
  const params = (await searchParams) ?? {};
  const table = params.table ?? "04";

  return (
    <main className="grid min-h-screen place-items-center p-4">
      <section className="w-full max-w-[370px] overflow-hidden rounded-[28px] bg-white shadow-2xl shadow-slate-900/10">
        <TableHeader table={table} branch="Malang" zone="Indoor WFC" />

        <div className="px-6 pb-6 pt-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
            <Check className="size-3" />
            Informasi meja berhasil dibaca
          </span>

          <h2 className="mt-5 text-[22px] font-extrabold leading-tight">
            Selamat datang di area WFC.
          </h2>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
            Lihat informasi fasilitas meja dan bantu kami menjaga ambience
            tetap nyaman.
          </p>

          <div className="mt-5 rounded-xl bg-slate-50 p-4">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Petunjuk penggunaan
            </p>
            <ol className="mt-3 space-y-2 text-[11px] text-slate-600">
              {steps.map((s, i) => (
                <li key={s}>
                  {i + 1}. {s}
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {facilities.map((f) => (
              <FacilityCard key={f.label} {...f} />
            ))}
          </div>

          <Link
            href={`/customer/feedback?table=${table}`}
            className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-ink py-3.5 text-[12px] font-bold text-white transition hover:bg-ink-soft"
          >
            Beri feedback ambience
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default function CustomerPage({
  searchParams,
}: {
  searchParams?: SearchParams | Promise<SearchParams>;
}) {
  return (
    <Suspense fallback={<Skeleton />}>
      <CustomerContent searchParams={searchParams} />
    </Suspense>
  );
}
