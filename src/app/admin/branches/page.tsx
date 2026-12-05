import Link from "next/link";
import BrandLogo from "@/components/brand/BrandLogo";
import BranchCard from "@/components/admin/BranchCard";
import { branches } from "@/data/branches";

export default function BranchesPage() {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <BrandLogo tone="onLight" />
        <Link href="/" className="text-[11px] font-semibold hover:text-muted">
          Keluar
        </Link>
      </header>

      <section className="mx-auto max-w-3xl px-6 pt-10 text-center">
        <span className="inline-block rounded-full bg-white px-3 py-1 text-[10px] font-semibold shadow-sm">
          Langkah 2 · Pilih cabang
        </span>
        <h1 className="mt-5 text-3xl font-extrabold">
          Cabang mana yang akan dikelola?
        </h1>
        <p className="mt-2 text-[12px] text-muted">
          Dashboard admin hanya menampilkan data operasional dari cabang
          terpilih.
        </p>

        <div className="mt-8 grid gap-4 text-left sm:grid-cols-3">
          {branches.map((b) => (
            <BranchCard key={b.slug} {...b} />
          ))}
        </div>
      </section>
    </main>
  );
}