import { Download } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import DashboardView from "@/components/management/DashboardView";

export default function ManagementDashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard Utama Manajemen"
        description="Ringkasan indikator operasional dan evaluasi MOV."
        badge="Owner · Supervisor"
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

      <DashboardView />
    </>
  );
}
