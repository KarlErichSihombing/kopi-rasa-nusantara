import { Suspense } from "react";
import { notFound } from "next/navigation";
import Sidebar from "@/components/admin/Sidebar";
import Topbar from "@/components/admin/Topbar";
import { branches, getBranch } from "@/data/branches";

type Params = { branch: string };

export function generateStaticParams() {
  return branches.map((b) => ({ branch: b.slug }));
}

async function BranchShell({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<Params>;
}) {
  const { branch: slug } = await params;
  const branch = getBranch(slug);
  if (!branch) notFound();

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[240px_1fr]">
      <Sidebar slug={branch.slug} />
      <div className="min-w-0">
        <Topbar branch={branch} />
        <main className="px-6 pb-10 pt-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}

export default function AdminBranchLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<Params>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <BranchShell params={params}>{children}</BranchShell>
    </Suspense>
  );
}