import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Download, Plus } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import AuditView from "@/components/admin/audit/AuditView";
import { branches, getBranch } from "@/data/branches";
import { extraAuditors, findingsByBranch, sensorByBranch } from "@/data/audit";

type Params = { branch: string };

export function generateStaticParams() {
  return branches.map((b) => ({ branch: b.slug }));
}

function Skeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-8 w-64 rounded-lg bg-slate-200" />
      <div className="h-4 w-96 max-w-full rounded bg-slate-200" />
      <div className="mt-6 grid gap-4 xl:grid-cols-[1.7fr_1fr]">
        <div className="h-[520px] rounded-2xl bg-slate-200" />
        <div className="h-[520px] rounded-2xl bg-slate-200" />
      </div>
    </div>
  );
}

async function AuditContent({ params }: { params: Promise<Params> }) {
  const { branch: slug } = await params;
  const branch = getBranch(slug);
  if (!branch) notFound();

  return (
    <>
      <PageHeader
        title="Audit Ambience"
        description="Pemeriksaan kondisi ambience berdasarkan meja atau area."
        badge="Admin Cabang"
        action={
          <div className="flex gap-2.5">
            <button className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-[11px] font-semibold transition hover:bg-slate-50">
              <Download className="size-3.5" />
              Ekspor
            </button>
            <a
              href="#form-audit"
              className="flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-[11px] font-semibold text-white transition hover:bg-ink-soft"
            >
              <Plus className="size-3.5" />
              Audit baru
            </a>
          </div>
        }
      />

      {/* key = slug supaya state form ter-reset saat ganti cabang */}
      <AuditView
        key={branch.slug}
        auditors={[branch.manager, ...(extraAuditors[branch.slug] ?? [])]}
        initialFindings={findingsByBranch[branch.slug] ?? []}
        sensor={sensorByBranch[branch.slug]}
      />
    </>
  );
}

export default function AuditPage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={<Skeleton />}>
      <AuditContent params={params} />
    </Suspense>
  );
}