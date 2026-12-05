import { Download } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import EvaluationView from "@/components/management/EvaluationView";

export default function ManagementEvaluationPage() {
  return (
    <>
      <PageHeader
        title="Laporan Evaluasi"
        description="Ringkasan KPI, hasil MOV, dan dampak sebelum-sesudah perbaikan."
        badge="Manajemen"
        action={
          <button
            type="button"
            className="flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-[11px] font-semibold transition hover:bg-slate-50"
          >
            <Download className="size-3.5" />
            Ekspor
          </button>
        }
      />

      <EvaluationView />
    </>
  );
}
