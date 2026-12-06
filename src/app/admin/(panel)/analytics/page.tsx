import { Download } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import AnalyticsView from "@/components/admin-panel/AnalyticsView";

export default function AdminAnalyticsPage() {
  return (
    <>
      <PageHeader
        title="Survey Analytics"
        description="Analisis respons Google Forms yang tersimpan di Google Sheets."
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

      <AnalyticsView />
    </>
  );
}
