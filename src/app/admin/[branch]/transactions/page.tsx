import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Download, Plus } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import TransactionsView from "@/components/admin/transactions/TransactionsView";
import { branches, getBranch } from "@/data/branches";
import { transactions } from "@/data/transactions";

type Params = { branch: string };

export function generateStaticParams() {
  return branches.map((b) => ({ branch: b.slug }));
}

function Skeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-8 w-64 rounded-lg bg-slate-200" />
      <div className="h-4 w-96 max-w-full rounded bg-slate-200" />
      <div className="mt-6 grid gap-4 xl:grid-cols-[0.9fr_1.6fr]">
        <div className="h-[480px] rounded-2xl bg-slate-200" />
        <div className="h-[380px] rounded-2xl bg-slate-200" />
      </div>
    </div>
  );
}

async function TransactionsContent({ params }: { params: Promise<Params> }) {
  const { branch: slug } = await params;
  const branch = getBranch(slug);
  if (!branch) notFound();

  return (
    <>
      <PageHeader
        title="Data Transaksi"
        description="Input, impor, validasi, dan verifikasi transaksi pelanggan."
        badge="Admin Cabang"
        action={
          <div className="flex gap-2.5">
            <button className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-[11px] font-semibold transition hover:bg-slate-50">
              <Download className="size-3.5" />
              Ekspor
            </button>
            <a
              href="#input-transaksi"
              className="flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-[11px] font-semibold text-white transition hover:bg-ink-soft"
            >
              <Plus className="size-3.5" />
              Input transaksi
            </a>
          </div>
        }
      />

      {/* key = slug supaya state ter-reset saat ganti cabang */}
      <TransactionsView
        key={branch.slug}
        branchSlug={branch.slug}
        initial={transactions.filter((t) => t.branch === branch.slug)}
        knownInvoices={transactions.map((t) => t.invoice)}
      />
    </>
  );
}

export default function TransactionsPage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={<Skeleton />}>
      <TransactionsContent params={params} />
    </Suspense>
  );
}