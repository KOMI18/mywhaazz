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
  Calendar,
  ChevronLeft,
  ChevronRight,
  BookIcon
} from "lucide-react";
import { useUserAuthStore } from "@/store/userAuthStore";

// 1. On structure le menu en ajoutant le module requis pour afficher chaque onglet
const menuItems = [
  { name: "Vue d'ensemble", href: "/dashboard", icon: LayoutDashboard },
  { name: "Mes Agents", href: "/dashboard/agents", icon: Users },
  
  // Onglets visibles uniquement si le module "Ventes" (salling_product) est actif
  { name: "Catalogue", href: "/dashboard/products", icon: ShoppingBag, requiredModule: "salling_product" },
  { name: "Commandes", href: "/dashboard/orders", icon: MessageSquare, requiredModule: "salling_product" },
  
  // Onglets visibles uniquement si le module "Gestion des Réservations" (booking_management) est actif
  { name: "Events", href: "/dashboard/event", icon: BookIcon, requiredModule: "booking_management" },
  { name: "Reservations", href: "/dashboard/booking", icon: Calendar, requiredModule: "booking_management" },

  // { name: "Paramètres", href: "/dashboard/settings", icon: Settings },
];

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  
  // 2. On récupère l'utilisateur depuis ton store Zustand
  const { user, loading } = useUserAuthStore();

  // Extraction sécurisée des modules de l'utilisateur (on prévoit un tableau vide par défaut si pas connecté)
  const userModules = user?.module || [];
  console.log('user' , user);
  console.log('user module' , userModules);
  return (
    <aside 
      className={cn(
        "hidden flex-col bg-sidebar text-white md:flex transition-all duration-300 relative border-r border-zinc-800 h-full",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Bouton pour réduire/ouvrir */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-7 z-40 flex h-6 w-6 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-400 hover:text-white transition-transform"
      >
        {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </button>

      {/* Logo */}
      <div className={cn("flex h-20 items-center px-6", isCollapsed && "justify-center px-0")}>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shrink-0">
            <Zap className="h-5 w-5 text-white" fill="currentColor" />
          </div>
          {!isCollapsed && <span className="text-xl font-bold tracking-tight">Whaazz</span>}
        </div>
      </div>

      {/* Navigation Dynamique */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {menuItems.map((item) => {
          // 3. LOGIQUE DE FILTRAGE : Si l'onglet demande un module et que le user ne l'a pas, on ne l'affiche pas
          if (item.requiredModule && !userModules.includes(item.requiredModule)) {
            return null;
          }

          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={isCollapsed ? item.name : undefined}
              className={cn(
                "group flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-white",
                isCollapsed && "justify-center px-0"
              )}
            >
              <item.icon className={cn(
                "h-5 w-5 transition-colors shrink-0",
                isCollapsed ? "" : "mr-3",
                isActive ? "text-primary" : "group-hover:text-white"
              )} />
              {!isCollapsed && <span className="truncate">{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer Sidebar */}
      <div className="border-t border-zinc-800 p-4">
        {isCollapsed ? (
          <div className="flex justify-center text-primary font-bold text-xs">PRO</div>
        ) : (
          <div className="rounded-xl bg-zinc-900 p-3">
            <p className="text-xs font-medium text-zinc-500">Plan Pro</p>
            <div className="mt-1 flex items-center justify-between">
              <span className="text-sm font-semibold text-white">Illimité</span>
              <div className="h-2 w-12 rounded-full bg-primary/20">
                 <div className="h-full w-full rounded-full bg-primary" />
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}