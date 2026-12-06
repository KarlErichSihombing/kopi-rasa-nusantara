"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import { useAdminBranch } from "./BranchContext";

export default function AdminTopbar() {
  const { data } = useAdminBranch();

  return (
    <header className="flex items-center justify-between border-b border-line bg-white/80 px-6 py-3 backdrop-blur lg:px-8">
      <div>
        <p className="text-[13px] font-bold">{data.label}</p>
        <p className="text-[10px] text-slate-400">Selasa, 28 Mei · 10.48 WIB</p>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          aria-label="Notifikasi"
          className="relative grid size-9 place-items-center rounded-xl border border-line bg-white transition hover:bg-slate-50"
        >
          <Bell className="size-4" />
          <span className="absolute right-2 top-2 size-1.5 rounded-full bg-red-500" />
        </button>

        <span className="rounded-full bg-ink px-3.5 py-1.5 text-[10px] font-semibold text-white">
          Admin Cabang
        </span>

        <Link
          href="/"
          title="Keluar ke halaman awal"
          className="grid size-9 place-items-center rounded-full bg-slate-200 text-[11px] font-bold transition hover:bg-slate-300"
        >
          NS
        </Link>
      </div>
    </header>
  );
}
