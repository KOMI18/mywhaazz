import { BookIcon, Calendar, LayoutDashboard, MessageSquare, Settings, ShoppingBag, Users, Wallet } from "lucide-react";

const menuItems = [
  { name: "Vue d'ensemble", href: "/dashboard", icon: LayoutDashboard },
  { name: "Agents", href: "/dashboard/agents", icon: Users },

  // Onglets visibles uniquement si le module "Ventes" (salling_product) est actif
  { name: "Catalogue", href: "/dashboard/products", icon: ShoppingBag, requiredModule: "salling_product" },
  { name: "Commandes", href: "/dashboard/orders", icon: MessageSquare, requiredModule: "salling_product" },
  { name: "Solde", href: "/dashboard/solde", icon: Wallet, requiredModule: "salling_product" },

  // Onglets visibles uniquement si le module "Gestion des Réservations" (booking_management) est actif
  { name: "Réservations", href: "/dashboard/event", icon: BookIcon, requiredModule: "booking_management" },
  { name: "Planning", href: "/dashboard/booking", icon: Calendar, requiredModule: "booking_management" },
  { name: "Paramètres", href: "/dashboard/parametres", icon: Settings },
];

/** Entrées du menu accessibles avec les modules de l'utilisateur. */
export const visibleMenuItems = (modules: string[] = []) =>
  menuItems.filter((item) => !item.requiredModule || modules.includes(item.requiredModule));
