import { BranchProvider } from "@/components/admin-panel/BranchContext";
import AdminSidebar from "@/components/admin-panel/AdminSidebar";
import AdminTopbar from "@/components/admin-panel/AdminTopbar";

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BranchProvider>
      <div className="min-h-screen lg:grid lg:grid-cols-[240px_1fr]">
        <AdminSidebar />
        <div className="min-w-0">
          <AdminTopbar />
          <main className="px-6 pb-10 pt-6 lg:px-8">{children}</main>
        </div>
      </div>
    </BranchProvider>
  );
}
