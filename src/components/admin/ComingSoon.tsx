export default function ComingSoon({ page }: { page: string }) {
  return (
    <div className="mt-8 grid min-h-[320px] place-items-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
      <div>
        <p className="text-[13px] font-bold">{page}</p>
        <p className="mt-1 text-[11px] text-muted">
          Konten halaman ini menunggu desain dari Figma.
        </p>
      </div>
    </div>
  );
}