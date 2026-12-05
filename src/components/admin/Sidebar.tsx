"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  ClipboardList,
  CreditCard,
  FileText,
  LayoutDashboard,
  MessageSquare,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";
import BrandLogo from "@/components/brand/BrandLogo";
import { cn } from "@/lib/utils";

const menu = [
  { path: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "customers", label: "Data Pelanggan", icon: Users },
  { path: "transactions", label: "Transaksi", icon: CreditCard },
  { path: "audit", label: "Audit Ambience", icon: FileText },
  { path: "feedback", label: "Feedback Pelanggan", icon: MessageSquare },
  { path: "actions", label: "Tindakan Perbaikan", icon: Wrench },
];

// Hanya untuk Manajemen/Owner, tampil terkunci di admin cabang
const locked = [
  { label: "RPR90 & Cohort", icon: BarChart3 },
  { label: "Perbandingan Cabang", icon: TrendingUp },
  { label: "Laporan Evaluasi", icon: ClipboardList },
];

export default function Sidebar({ slug }: { slug: string }) {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen flex-col border-r border-line bg-white p-4 lg:flex">
      <div className="px-2 pt-1">
        <BrandLogo tone="onLight" />
      </div>

      <p className="mt-8 px-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
        Menu utama
      </p>

      <nav className="mt-3 space-y-1">
        {menu.map(({ path, label, icon: Icon }) => {
          const href = `/admin/${slug}/${path}`;
          const active = pathname.startsWith(href);
          return (
            <Link
              key={path}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[12px] font-semibold transition",
                active
                  ? "bg-ink text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-ink"
              )}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          );
        })}

        {locked.map(({ label, icon: Icon }) => (
          <div
            key={label}
            aria-disabled
            className="flex cursor-not-allowed items-center gap-3 px-3 py-2.5 text-[12px] font-semibold text-slate-300"
          >
            <Icon className="size-4" />
            <span className="flex-1">{label}</span>
            <span className="text-[8px] font-medium">Terkunci</span>
          </div>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl border border-line bg-slate-50 p-4">
        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          Hak akses aktif
        </p>
        <p className="mt-2 text-[12px] font-bold">Supervisor Cabang</p>
        <p className="mt-1 text-[10px] text-muted">
          6 halaman tersedia sesuai peran.
        </p>
      </div>
    </aside>
  );
}