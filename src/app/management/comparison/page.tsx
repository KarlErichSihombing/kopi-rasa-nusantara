import { Download } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import ComparisonView from "@/components/management/ComparisonView";

export default function ManagementComparisonPage() {
  return (
    <>
      <PageHeader
        title="Perbandingan Cabang"
        description="Perbandingan RPR90, dwell time, dan feedback score antar-cabang."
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

      <ComparisonView />
    </>
  );
}
