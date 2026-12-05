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

type NavItem =
  | {
      type: "link";
      href: string;
      label: string;
      icon: React.ComponentType<{ className?: string }>;
    }
  | {
      type: "locked";
      label: string;
      icon: React.ComponentType<{ className?: string }>;
    };

const menu: NavItem[] = [
  { type: "link", href: "/management/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { type: "locked", label: "Data Pelanggan", icon: Users },
  { type: "locked", label: "Transaksi", icon: CreditCard },
  { type: "locked", label: "Audit Ambience", icon: FileText },
  { type: "locked", label: "Feedback Pelanggan", icon: MessageSquare },
  { type: "link", href: "/management/actions", label: "Tindakan Perbaikan", icon: Wrench },
  { type: "link", href: "/management/cohort", label: "RPR90 & Cohort", icon: BarChart3 },
  { type: "link", href: "/management/comparison", label: "Perbandingan Cabang", icon: TrendingUp },
  { type: "link", href: "/management/evaluation", label: "Laporan Evaluasi", icon: ClipboardList },
];

export default function ManagementSidebar() {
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
        {menu.map((item) => {
          const Icon = item.icon;
          if (item.type === "locked") {
            return (
              <div
                key={item.label}
                aria-disabled
                className="flex cursor-not-allowed items-center gap-3 px-3 py-2.5 text-[12px] font-semibold text-slate-300"
              >
                <Icon className="size-4 shrink-0" />
                <span className="flex-1">{item.label}</span>
                <span className="text-[8px] font-medium">Terkunci</span>
              </div>
            );
          }

          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[12px] font-semibold transition",
                active
                  ? "bg-ink text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-ink"
              )}
            >
              <Icon className="size-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-line bg-slate-50 p-4">
        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          Hak akses aktif
        </p>
        <p className="mt-2 text-[12px] font-bold">Owner</p>
        <p className="mt-1 text-[10px] text-muted">
          5 halaman tersedia sesuai peran.
        </p>
      </div>
    </aside>
  );
}
