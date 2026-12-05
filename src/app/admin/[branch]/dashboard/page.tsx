import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  Clock,
  CreditCard,
  Download,
  Filter,
  MessageSquare,
  Users,
  Wrench,
} from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import StatCard from "@/components/admin/StatCard";
import ActivityTable from "@/components/admin/ActivityTable";
import AmbienceSummary from "@/components/admin/AmbienceSummary";
import { branches, getBranch } from "@/data/branches";
import { dashboardData } from "@/data/dashboard";

type Params = { branch: string };

const icons = {
  customers: <Users className="size-4" />,
  visits: <Clock className="size-4" />,
  transactions: <CreditCard className="size-4" />,
  feedback: <MessageSquare className="size-4" />,
  actions: <Wrench className="size-4" />,
};

export function generateStaticParams() {
  return branches.map((b) => ({ branch: b.slug }));
}

function DashboardSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-8 w-64 rounded-lg bg-slate-200" />
      <div className="h-4 w-96 max-w-full rounded bg-slate-200" />
      <div className="mt-6 h-24 rounded-2xl bg-slate-200" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-36 rounded-2xl bg-slate-200" />
        ))}
      </div>
    </div>
  );
}

async function DashboardContent({ params }: { params: Promise<Params> }) {
  const { branch: slug } = await params;
  const branch = getBranch(slug);
  if (!branch) notFound();

  const data = dashboardData[branch.slug];

  return (
    <>
      <PageHeader
        title="Dashboard Cabang"
        description="Ringkasan indikator operasional dan evaluasi MOV."
        action={
          <button className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-[11px] font-semibold transition hover:bg-slate-50">
            <Download className="size-3.5" />
            Ekspor
          </button>
        }
      />

      <section className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-white p-5">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            Cabang yang dikelola
          </p>
          <p className="mt-2 text-[18px] font-extrabold">
            Kopi Rasa · {branch.city}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="periode" className="text-[10px] text-muted">
            Periode
          </label>
          <select
            id="periode"
            defaultValue="bulan-berjalan"
            className="rounded-xl border border-line bg-white px-3 py-2.5 text-[11px] font-semibold outline-none focus:border-ink"
          >
            <option value="bulan-berjalan">Bulan berjalan</option>
            <option value="bulan-lalu">Bulan lalu</option>
            <option value="3-bulan">3 bulan terakhir</option>
          </select>
          <button className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-[11px] font-semibold transition hover:bg-slate-50">
            <Filter className="size-3.5" />
            Terapkan
          </button>
        </div>
      </section>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {data.stats.map((s) => (
          <StatCard
            key={s.key}
            icon={icons[s.key]}
            value={s.value}
            label={s.label}
            sub={s.sub}
          />
        ))}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.7fr_1fr]">
        <ActivityTable rows={data.activities} />
        <AmbienceSummary items={data.ambience} />
      </div>
    </>
  );
}

export default function DashboardPage({
  params,
}: {
  params: Promise<Params>;
}) {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent params={params} />
    </Suspense>
  );
}