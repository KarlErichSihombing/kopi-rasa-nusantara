import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import FeedbackView from "@/components/admin/feedback/FeedbackView";
import { branches, getBranch } from "@/data/branches";
import { feedbacks } from "@/data/feedback";

type Params = { branch: string };

export function generateStaticParams() {
  return branches.map((b) => ({ branch: b.slug }));
}

function Skeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-8 w-64 rounded-lg bg-slate-200" />
      <div className="h-4 w-96 max-w-full rounded bg-slate-200" />
      <div className="mt-6 h-16 rounded-2xl bg-slate-200" />
      <div className="grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-28 rounded-2xl bg-slate-200" />
        ))}
      </div>
      <div className="h-72 rounded-2xl bg-slate-200" />
    </div>
  );
}

async function FeedbackContent({ params }: { params: Promise<Params> }) {
  const { branch: slug } = await params;
  const branch = getBranch(slug);
  if (!branch) notFound();

  return (
    <>
      <PageHeader
        title="Feedback Pelanggan"
        description="Daftar penilaian ambience yang masuk melalui QR meja."
        badge="Admin Cabang"
        action={
          <button className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-[11px] font-semibold transition hover:bg-slate-50">
            <Download className="size-3.5" />
            Ekspor
          </button>
        }
      />

      {/* key = slug supaya filter ter-reset saat ganti cabang */}
      <FeedbackView key={branch.slug} branchSlug={branch.slug} items={feedbacks} />
    </>
  );
}

export default function FeedbackPage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={<Skeleton />}>
      <FeedbackContent params={params} />
    </Suspense>
  );
}