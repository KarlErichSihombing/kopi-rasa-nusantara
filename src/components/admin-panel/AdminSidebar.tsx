"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Armchair,
  BarChart3,
  LayoutGrid,
  Settings,
  Smile,
  Wrench,
} from "lucide-react";
import BrandLogo from "@/components/brand/BrandLogo";
import { cn } from "@/lib/utils";
import { useAdminBranch } from "./BranchContext";

const menu = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/admin/analytics", label: "Analitik Survei", icon: BarChart3 },
  { href: "/admin/ambience", label: "Manajemen Ambience", icon: Smile },
  { href: "/admin/tracking", label: "Tracking Perbaikan", icon: Wrench },
  { href: "/admin/tables", label: "Monitoring Meja", icon: Armchair },
  { href: "/admin/settings", label: "Sumber Data & Pengaturan", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { data, loading } = useAdminBranch();
  const connected = Boolean(data?.configured);

  return (
    <aside className="sticky top-0 hidden h-screen flex-col border-r border-line bg-white p-4 lg:flex">
      <div className="px-2 pt-1">
        <BrandLogo tone="onLight" />
      </div>

      <p className="mt-8 px-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
        Menu utama
      </p>

      <nav className="mt-3 space-y-1">
        {menu.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[12px] font-semibold transition",
                active
                  ? "bg-ink text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-ink"
              )}
            >
              <Icon className="size-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-line bg-slate-50/70 p-4">
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              "size-1.5 rounded-full",
              loading
                ? "animate-pulse bg-amber-500"
                : connected
                  ? "bg-emerald-500"
                  : "bg-rose-500"
            )}
          />
          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            {loading
              ? "Menyinkronkan..."
              : connected
                ? "Google Sheets · Live"
                : "Sheets · Belum Terhubung"}
          </p>
        </div>
        <p className="mt-1.5 text-[10px] text-slate-400">
          {connected
            ? `Sinkron terakhir: ${data?.syncedAt ?? "-"}`
            : "Isi kredensial di .env.local"}
        </p>
      </div>
    </aside>
  );
}
