import Link from "next/link";
import { QrCode } from "lucide-react";
import BrandLogo from "@/components/brand/BrandLogo";

type Props = { table: string; branch: string; zone: string };

export default function TableHeader({ table, branch, zone }: Props) {
  return (
    <header className="bg-ink px-6 pb-6 pt-6 text-white">
      <div className="flex items-center justify-between">
        <BrandLogo />
        <Link
          href="/"
          className="rounded-lg border border-white/15 px-3 py-1.5 text-[10px] font-semibold transition hover:bg-white/10"
        >
          Keluar demo
        </Link>
      </div>

      <div className="mt-8 flex items-end justify-between">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            QR teridentifikasi
          </p>
          <h1 className="mt-1.5 text-[28px] font-extrabold leading-none">
            Meja {table}
          </h1>
          <p className="mt-2 text-[11px] text-slate-300">
            Cabang {branch} · {zone}
          </p>
        </div>
        <div className="grid size-12 place-items-center rounded-xl bg-ink-soft">
          <QrCode className="size-5" />
        </div>
      </div>
    </header>
  );
}