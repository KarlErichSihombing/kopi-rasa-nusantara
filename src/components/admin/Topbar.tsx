import Link from "next/link";
import { Bell } from "lucide-react";
import { initials } from "@/lib/utils";
import type { Branch } from "@/data/branches";

export default function Topbar({ branch }: { branch: Branch }) {
  return (
    <header className="flex items-center justify-between border-b border-line bg-white/70 px-6 py-3 backdrop-blur lg:px-8">
      <div>
        <p className="text-[13px] font-bold">{branch.name}</p>
        <p className="text-[9px] text-slate-400">Wireframe sistem MOV · v1.0</p>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          aria-label="Notifikasi"
          className="relative grid size-9 place-items-center rounded-xl border border-line bg-white transition hover:bg-slate-50"
        >
          <Bell className="size-4" />
          <span className="absolute right-2 top-2 size-1.5 rounded-full bg-red-500" />
        </button>

        <span className="rounded-full bg-ink px-3 py-1.5 text-[10px] font-semibold text-white">
          Supervisor Cabang
        </span>

        <Link
          href="/"
          className="rounded-xl border border-line bg-white px-3.5 py-2 text-[11px] font-semibold transition hover:bg-slate-50"
        >
          Keluar
        </Link>

        <div className="grid size-9 place-items-center rounded-full bg-slate-200 text-[11px] font-bold">
          {initials(branch.manager)}
        </div>
      </div>
    </header>
  );
}