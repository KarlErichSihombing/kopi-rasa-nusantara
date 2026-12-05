import Link from "next/link";
import { ArrowRight, Store } from "lucide-react";

type Props = {
  slug: string;
  name: string;
  manager: string;
  tables: number;
};

export default function BranchCard({ slug, name, manager, tables }: Props) {
  return (
    <Link
      href={`/admin/${slug}/dashboard`}
      className="group block rounded-2xl border border-line bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/5"
    >
      <div className="grid size-8 place-items-center rounded-lg bg-slate-100 text-ink">
        <Store className="size-4" />
      </div>

      <h2 className="mt-7 text-[16px] font-extrabold">{name}</h2>
      <p className="mt-2 text-[11px] text-muted">{manager}</p>
      <p className="mt-0.5 text-[9px] text-slate-400">{tables} meja WFC</p>

      <span className="mt-4 flex items-center gap-2 text-[11px] font-bold">
        Pilih cabang
        <ArrowRight className="size-3.5 transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}