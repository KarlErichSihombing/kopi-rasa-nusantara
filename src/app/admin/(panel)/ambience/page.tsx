import { Download } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import AmbienceView from "@/components/admin-panel/AmbienceView";

export default function AdminAmbiencePage() {
  return (
    <>
      <PageHeader
        title="Ambience Management"
        description="Evaluasi manual kondisi ruang berdasarkan masukan pelanggan."
        badge="Admin Internal"
        action={
          <button
            type="button"
            className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-[11px] font-semibold transition hover:bg-slate-50"
          >
            <Download className="size-3.5" />
            Ekspor laporan
          </button>
        }
      />

      <AmbienceView />
    </>
  );
}
