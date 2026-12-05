import { Suspense } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import TableHeader from "@/components/customer/TableHeader";

type SearchParams = { table?: string };

// Ambil angka saja dan pastikan 2 digit, mis. "4" -> "04"
function normalizeTable(raw?: string) {
  const digits = (raw ?? "").replace(/\D/g, "").slice(0, 2);
  return digits ? digits.padStart(2, "0") : "04";
}

function Skeleton() {
  return (
    <main className="grid min-h-screen place-items-center p-4">
      <div className="h-[390px] w-full max-w-[370px] animate-pulse rounded-[28px] bg-slate-200" />
    </main>
  );
}

async function ThanksContent({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const table = normalizeTable(params.table);
  const reference = `FDB-M${table}-2605`;

  return (
    <main className="grid min-h-screen place-items-center p-4">
      <section className="w-full max-w-[370px] overflow-hidden rounded-[28px] bg-white shadow-2xl shadow-slate-900/10">
        <TableHeader table={table} branch="Malang" zone="Indoor WFC" />

        <div className="px-6 pb-10 pt-12 text-center">
          <div className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-100 text-emerald-700">
            <Check className="size-6" strokeWidth={2.5} />
          </div>

          <h1 className="mt-6 text-[20px] font-extrabold leading-tight">
            Feedback berhasil dikirim.
          </h1>
          <p className="mx-auto mt-2 max-w-[280px] text-[12px] leading-relaxed text-muted">
            Penilaian untuk Meja {table} telah tersimpan dan akan masuk ke
            dashboard Cabang Malang.
          </p>

          <span className="mt-3 inline-block rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[10px] font-semibold text-emerald-700">
            Referensi · {reference}
          </span>

          <Link
            href={`/customer?table=${table}`}
            className="mt-7 block rounded-xl border border-line py-3 text-[11px] font-bold transition hover:bg-slate-50"
          >
            Kembali ke informasi meja
          </Link>
        </div>
      </section>
    </main>
  );
}

export default function ThanksPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <Suspense fallback={<Skeleton />}>
      <ThanksContent searchParams={searchParams} />
    </Suspense>
  );
}