import ManagementSidebar from "@/components/management/ManagementSidebar";
import ManagementTopbar from "@/components/management/ManagementTopbar";

export default function ManagementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[240px_1fr]">
      <ManagementSidebar />
      <div className="min-w-0">
        <ManagementTopbar />
        <main className="px-6 pb-10 pt-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
