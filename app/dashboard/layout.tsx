"use client";
import { Sidebar } from "@/components/layouts/sidebar";
import { Topbar } from "@/components/layouts/topbar";
import { Providers } from "@/components/providers";
import { Toaster } from "@/components/ui/sonner";
import { SocketProvider } from "@/contexts/SocketContext";
import { useEffect, useState } from "react";
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  // On gère l'état ouvert/fermé ici
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Les fenêtres et menus s'ouvrent hors de cette page : ils ont besoin du thème sombre sur <html>
  useEffect(() => {
    document.documentElement.classList.add("dark");
    return () => document.documentElement.classList.remove("dark");
  }, []);

  return (
    <div className="dark flex h-screen w-full bg-sidebar overflow-hidden">
      {/* On passe l'état et la fonction de modification à la Sidebar */}
      <Sidebar 
        isCollapsed={isCollapsed} 
        onToggle={() => setIsCollapsed(!isCollapsed)} 
      />
      
      <div className="flex flex-1 flex-col h-full min-w-0">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#0d1a15]">
          <div className="mx-auto max-w-7xl">
            <Providers><SocketProvider>{children}</SocketProvider></Providers>
          </div>
        </main>
      </div>
      <Toaster position="top-center" />
    </div>
  );
}