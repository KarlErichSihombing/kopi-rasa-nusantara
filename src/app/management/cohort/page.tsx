import { Download } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import CohortView from "@/components/management/CohortView";

export default function ManagementCohortPage() {
  return (
    <>
      <PageHeader
        title="Analisis RPR90 & Cohort"
        description="Perhitungan pembelian ulang setelah periode observasi 90 hari."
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

      <CohortView />
    </>
  );
}
