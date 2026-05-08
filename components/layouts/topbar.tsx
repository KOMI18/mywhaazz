"use client";

import { Search, Bell, ChevronDown, User, Settings, LogOut } from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import Cookies from "js-cookie";
import { AuthServices } from "@/services/auth.service";
export function Topbar() {

const router = useRouter();
 const logout = async ()  => {
   
   try {
    await AuthServices.logout();
     localStorage.removeItem("user");
     router.push('/auth/login');
   } catch (error) {
     console.log(error);
   }
  };
  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-sidebar px-8">
      {/* Barre de recherche discrète */}
      <div className="relative w-96 max-w-md hidden sm:block">
       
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
                <span className="text-sm text-primary font-semibold leading-none">Parfait Kom</span>
                <span className="text-[11px] text-muted-foreground">Admin</span>
              </div>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Mon Compte</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer">
              <User className="mr-2 h-4 w-4" /> Profil
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <Settings className="mr-2 h-4 w-4" /> Paramètres
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout} className="text-destructive cursor-pointer focus:bg-destructive/10 focus:text-destructive">
              <LogOut className="mr-2 h-4 w-4" /> Déconnexion
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}