import { LayoutGrid, QrCode } from "lucide-react";
import HeroPanel from "@/components/entry/HeroPanel";
import EntryCard from "@/components/entry/EntryCard";
import RoleStats from "@/components/entry/RoleStats";

export default function EntryPage() {
  return (
    <main className="grid min-h-screen place-items-center p-4 md:p-8">
      <section className="grid min-h-[600px] w-full max-w-[1152px] overflow-hidden rounded-[28px] bg-white shadow-2xl shadow-slate-900/10 md:grid-cols-[42%_58%]">
        <HeroPanel />

        <div className="flex flex-col justify-center px-8 py-12 md:px-14">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            Pilih titik masuk
          </p>
          <h2 className="mt-3 text-3xl font-extrabold">Mulai simulasi alur</h2>
          <p className="mt-2 text-[13px] text-muted">
            Setiap pilihan menampilkan navigasi dan hak akses yang berbeda.
          </p>

          <div className="mt-8 space-y-3">
            <EntryCard
              variant="dark"
              href="/customer?table=04"
              icon={<QrCode className="size-5" />}
              title="Scan QR sebagai Pelanggan"
              description="Simulasi QR Meja 04 · Cabang Malang"
            />
            <EntryCard
              variant="light"
              href="/admin/login"
              icon={<LayoutGrid className="size-5" />}
              title="Login Admin"
              description="Akses dashboard survei, ambience, dan monitoring berbagai cabang"
            />
          </div>

          <RoleStats />
        </div>
      </section>
    </main>
  );
}