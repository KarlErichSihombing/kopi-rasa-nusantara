import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import TableHeader from "@/components/customer/TableHeader";
import FeedbackForm from "@/components/customer/FeedbackForm";

type SearchParams = { table?: string };

function Skeleton() {
  return (
    <main className="grid min-h-screen place-items-center p-4">
      <div className="h-[540px] w-full max-w-[400px] animate-pulse rounded-[28px] bg-slate-200" />
    </main>
  );
}

async function FeedbackContent({
  searchParams,
}: {
  searchParams?: SearchParams | Promise<SearchParams>;
}) {
  const params = (await searchParams) ?? {};
  const table = params.table ?? "04";

  return (
    <main className="grid min-h-screen place-items-center p-4">
      <section className="w-full max-w-[400px] overflow-hidden rounded-[28px] bg-white shadow-2xl shadow-slate-900/10">
        <TableHeader table={table} branch="Malang" zone="Indoor WFC" />

        <div className="px-6 pb-6 pt-4">
          <Link
            href={`/customer?table=${table}`}
            className="flex w-fit items-center gap-1.5 text-[11px] text-muted transition hover:text-ink"
          >
            <ArrowLeft className="size-3.5" />
            Kembali
          </Link>

          <p className="mt-5 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            Feedback ambience
          </p>
          <h1 className="mt-2 text-[22px] font-extrabold leading-tight">
            Bagaimana kondisi meja Anda?
          </h1>

          <FeedbackForm table={table} />
        </div>
      </section>
    </main>
  );
}

export default function FeedbackPage({
  searchParams,
}: {
  searchParams?: SearchParams | Promise<SearchParams>;
}) {
  return (
    <Suspense fallback={<Skeleton />}>
      <FeedbackContent searchParams={searchParams} />
    </Suspense>
  );
}
