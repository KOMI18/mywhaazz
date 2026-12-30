"use client";

import { ChevronDown, LogOut, Menu } from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"; // Modifier selon votre chemin exact, souvent @/components/ui/sheet
import { usePathname } from 'next/navigation';
import Link from "next/link"; // Ajout de Link
import { cn } from "@/lib/utils"; // Ajout de cn
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useUserAuthStore } from "@/store/userAuthStore";
import { LogoMark } from "@/components/site/logo";
import { visibleMenuItems } from "./menu-items";

export function Topbar() {
  const pathname = usePathname();
  const { user, logout: clearSession } = useUserAuthStore();
  const initials = (user?.name ?? "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "?";
  const logout = async () => {
    await clearSession();
    window.location.href = '/auth/login';
  };

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-sidebar px-4 md:px-8">
      {/* Zone Gauche : Menu Burger Mobile & Recherche */}
      <div className="flex items-center gap-4">
        {/* Menu Burger Mobile uniquement visible sous 'md' */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <button aria-label="Ouvrir le menu" className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-900 hover:text-white transition-colors">
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 bg-sidebar p-0 text-white border-r border-zinc-800">
              <SheetTitle className="sr-only">Navigation Mobile</SheetTitle>
              
              {/* Logo identique à la Sidebar */}
              <div className="flex h-20 items-center px-6">
                <div className="flex items-center gap-2">
                  <LogoMark inverted />
                  <span className="font-display text-xl font-bold tracking-tight">Whaazz</span>
                </div>
              </div>

              {/* Liens de navigation mobile */}
              <nav className="flex-1 space-y-1 px-3 py-4">
                {visibleMenuItems(user?.module).map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "group flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                        isActive 
                          ? "bg-primary/10 text-emerald-400" 
                          : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                      )}
                    >
                      <item.icon className={cn(
                        "mr-3 h-5 w-5 transition-colors",
                        isActive ? "text-emerald-400" : "group-hover:text-white"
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
        {/* Profil Utilisateur */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-3 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-muted">
              <Avatar className="h-8 w-8 border border-primary/20">
                <AvatarFallback className="bg-primary/10 text-emerald-400">{initials}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start hidden lg:flex">
                <span className="text-sm text-white font-semibold leading-none">{user?.name}</span>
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
