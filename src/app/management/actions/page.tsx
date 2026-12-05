import { Download } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import ActionsView from "@/components/management/ActionsView";

export default function ManagementActionsPage() {
  return (
    <>
      <PageHeader
        title="Evaluasi Tindakan Perbaikan"
        description="Masalah, PIC, biaya, tenggat, dan progres penyelesaian."
        badge="Admin Cabang · Manajemen"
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

      <ActionsView />
    </>
  );
}
