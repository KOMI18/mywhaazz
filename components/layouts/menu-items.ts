import { BookIcon, Calendar, LayoutDashboard, MessageSquare, Settings, ShieldCheck, ShoppingBag, Users, Wallet } from "lucide-react";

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
  // Équipe Whaazz seulement : l'API refuse les autres comptes
  { name: "Administration", href: "/dashboard/admin", icon: ShieldCheck, adminOnly: true },
];

/** Entrées du menu accessibles avec les modules et les droits de l'utilisateur. */
export const visibleMenuItems = (modules: string[] = [], admin = false) =>
  menuItems.filter((item) => (!item.requiredModule || modules.includes(item.requiredModule)) && (!item.adminOnly || admin));
