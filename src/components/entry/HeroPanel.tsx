import BrandLogo from "@/components/brand/BrandLogo";

export default function HeroPanel() {
  return (
    <aside className="relative flex flex-col justify-between overflow-hidden bg-ink p-10 text-white">
      {/* ring dekoratif */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 top-16 size-[270px] rounded-full border-[38px] border-white/[0.06]"
      />

      <BrandLogo />

      <div className="relative mt-24 md:mt-0">
        <span className="inline-block rounded-md bg-white px-2.5 py-1 text-[10px] font-semibold text-ink">
          User Flow Preview
        </span>
        <h1 className="mt-5 text-3xl font-extrabold leading-tight md:text-[32px]">
          Satu sistem, tiga alur pengguna.
        </h1>
        <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-slate-300">
          Pelanggan masuk melalui QR meja. Admin mengelola operasional cabang.
          Manajemen mengevaluasi KPI lintas cabang.
        </p>
      </div>
    </aside>
  );
}