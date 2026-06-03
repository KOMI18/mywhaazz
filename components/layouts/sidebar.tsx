"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Users, 
  ShoppingBag, 
  MessageSquare, 
  Settings,
  Zap,
  Book,
  Calendar
} from "lucide-react";

const menuItems = [
  { name: "Vue d'ensemble", href: "/dashboard", icon: LayoutDashboard },
  { name: "Mes Agents", href: "/dashboard/agents", icon: Users },
  { name: "Catalogue", href: "/dashboard/products", icon: ShoppingBag },
  { name: "Commandes", href: "/dashboard/orders", icon: MessageSquare },
  { name: "Reservation", href: "/dashboard/booking", icon: Calendar },
  { name: "Paramètres", href: "/dashboard/settings", icon: Settings },

];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 flex-col bg-sidebar text-white md:flex">
      {/* Logo */}
      <div className="flex h-20 items-center px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Zap className="h-5 w-5 text-white" fill="currentColor" />
          </div>
          <span className="text-xl font-bold tracking-tight">Whaazz</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
              )}
            >
              <item.icon className={cn(
                "mr-3 h-5 w-5 transition-colors",
                isActive ? "text-primary" : "group-hover:text-white"
              )} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Footer Sidebar (Version/User) */}
      <div className="border-t border-zinc-800 p-4">
        <div className="rounded-xl bg-zinc-900 p-3">
          <p className="text-xs font-medium text-zinc-500">Plan Pro</p>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-sm font-semibold text-white">Illimité</span>
            <div className="h-2 w-12 rounded-full bg-primary/20">
               <div className="h-full w-full rounded-full bg-primary" />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}