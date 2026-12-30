"use client";
import { Sidebar } from "@/components/layouts/sidebar";
import { Topbar } from "@/components/layouts/topbar";
import { SocketProvider } from "@/contexts/SocketContext";
import { useState } from "react";
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  // On gère l'état ouvert/fermé ici
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex h-screen w-full bg-sidebar overflow-hidden">
      {/* On passe l'état et la fonction de modification à la Sidebar */}
      <Sidebar 
        isCollapsed={isCollapsed} 
        onToggle={() => setIsCollapsed(!isCollapsed)} 
      />
      
      <div className="flex flex-1 flex-col h-full min-w-0">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-6 bg-zinc-950">
          <div className="mx-auto max-w-7xl">
            <SocketProvider>{children}</SocketProvider>
          </div>
        </main>
      </div>
    </div>
  );
}