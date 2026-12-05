import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Download, Plus } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import CustomersView from "@/components/admin/customers/CustomersView";
import { branches, getBranch } from "@/data/branches";
import { customers, sessions } from "@/data/customers";

type Params = { branch: string };

export function generateStaticParams() {
  return branches.map((b) => ({ branch: b.slug }));
}

function Skeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-8 w-72 rounded-lg bg-slate-200" />
      <div className="h-4 w-96 max-w-full rounded bg-slate-200" />
      <div className="mt-6 grid gap-4 xl:grid-cols-[1.9fr_1fr]">
        <div className="h-[420px] rounded-2xl bg-slate-200" />
        <div className="h-[420px] rounded-2xl bg-slate-200" />
      </div>
    </div>
  );
}

async function CustomersContent({ params }: { params: Promise<Params> }) {
  const { branch: slug } = await params;
  const branch = getBranch(slug);
  if (!branch) notFound();

  return (
    <>
      <PageHeader
        title="Data Pelanggan & Kunjungan"
        description="Pelanggan pseudonim dan riwayat sesi kunjungan cabang."
        badge="Admin Cabang"
        action={
          <div className="flex gap-2.5">
            <button className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-[11px] font-semibold transition hover:bg-slate-50">
              <Download className="size-3.5" />
              Ekspor
            </button>
            <button className="flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-[11px] font-semibold text-white transition hover:bg-ink-soft">
              <Plus className="size-3.5" />
              Tambah data
            </button>
          </div>
        }
      />

      {/* key = slug supaya state filter ter-reset saat ganti cabang */}
      <CustomersView
        key={branch.slug}
        branchSlug={branch.slug}
        customers={customers}
        sessions={sessions}
      />
    </>
  );
}

export default function CustomersPage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={<Skeleton />}>
      <CustomersContent params={params} />
    </Suspense>
  );
}