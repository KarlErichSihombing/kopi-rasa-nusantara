import { Download } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import TablesView from "@/components/admin-panel/TablesView";

export default function AdminTablesPage() {
  return (
    <>
      <PageHeader
        title="Table Monitoring"
        description="Evaluasi konsisten untuk seluruh 8 meja di cabang terpilih."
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

      <TablesView />
    </>
  );
}
