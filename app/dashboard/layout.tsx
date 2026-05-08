import { Sidebar } from "@/components/layouts/sidebar";
import { Topbar } from "@/components/layouts/topbar";
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-full bg-sidebar overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col h-full">
        <Topbar />
        <main className="flex-1 overflow-y-auto 0 p-6">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}