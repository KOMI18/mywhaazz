"use client";

import { Search, Bell, ChevronDown, User, Settings, LogOut, Menu, Zap, LayoutDashboard, ShoppingBag, MessageSquare } from "lucide-react"; // Ajout de Menu et Zap
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"; // Modifier selon votre chemin exact, souvent @/components/ui/sheet
import { useRouter, usePathname } from 'next/navigation'; // Ajout de usePathname
import Link from "next/link"; // Ajout de Link
import { cn } from "@/lib/utils"; // Ajout de cn
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import Cookies from "js-cookie";
import { AuthServices } from "@/services/auth.service";
import { useUserAuthStore } from "@/store/userAuthStore";

// Duplication des items pour le menu mobile (ou à exporter depuis sidebar.tsx)
const menuItems = [
  { name: "Vue d'ensemble", href: "/dashboard", icon: LayoutDashboard }, // Assurez-vous d'importer ces icônes si nécessaire ou réutilisez la même logique
  { name: "Mes Agents", href: "/dashboard/agents", icon: User },
  { name: "Catalogue", href: "/dashboard/products", icon: ShoppingBag },
  { name: "Commandes", href: "/dashboard/orders", icon: MessageSquare },
  { name: "Paramètres", href: "/dashboard/settings", icon: Settings },
];

export function Topbar() {
  const router = useRouter();
  const pathname = usePathname();
  const {user , loading} = useUserAuthStore();
  console.log('user',user);
  const logout = async () => {
  try {
    // 1. On appelle le back pour supprimer le cookie HTTP-Only
    await AuthServices.logout();
    useUserAuthStore.getState().logout(); 
    
  
    window.location.href = '/auth/login';
    
  } catch (error) {
    console.error("Erreur lors du logout:", error);
    // En cas d'échec réseau, on force quand même la sortie côté client
    window.location.href = '/auth/login';
  }
};

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-sidebar px-4 md:px-8">
      {/* Zone Gauche : Menu Burger Mobile & Recherche */}
      <div className="flex items-center gap-4">
        {/* Menu Burger Mobile uniquement visible sous 'md' */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <button className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-900 hover:text-white transition-colors">
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 bg-sidebar p-0 text-white border-r border-zinc-800">
              <SheetTitle className="sr-only">Navigation Mobile</SheetTitle>
              
              {/* Logo identique à la Sidebar */}
              <div className="flex h-20 items-center px-6">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                    <Zap className="h-5 w-5 text-white" fill="currentColor" />
                  </div>
                  <span className="text-xl font-bold tracking-tight">Whaazz</span>
                </div>
              </div>

              {/* Liens de navigation mobile */}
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
            </SheetContent>
          </Sheet>
        </div>

        {/* Barre de recherche (cachée sur mobile) */}
        <div className="relative w-96 max-w-md hidden sm:block"></div>
      </div>

      {/* Actions à droite */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative rounded-full p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
        </button>

        <div className="h-6 w-[1px] bg-border mx-2" />

        {/* Profil Utilisateur */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-3 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-muted">
              <Avatar className="h-8 w-8 border border-primary/20">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback className="bg-primary/10 text-primary">PK</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start hidden lg:flex">
                <span className="text-sm text-primary font-semibold leading-none">{user?.name}</span>
                <span className="text-[11px] text-muted-foreground">Admin</span>
              </div>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            {/* <DropdownMenuLabel>Mon Compte</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer">
              <User className="mr-2 h-4 w-4" /> Profil
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <Settings className="mr-2 h-4 w-4" /> Paramètres
            </DropdownMenuItem>
            <DropdownMenuSeparator /> */}
            <DropdownMenuItem onClick={logout} className="text-destructive cursor-pointer focus:bg-destructive/10 focus:text-destructive">
              <LogOut className="mr-2 h-4 w-4" /> Déconnexion
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
