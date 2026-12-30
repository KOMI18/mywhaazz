import { Agent } from "@/types/agent";
import { Booking } from "@/types/booking";
import { Order } from "@/types/order";
import { Product } from "@/types/product";

export const LOW_STOCK = 3;
const DAY = 86_400_000;

export type DayPoint = { date: Date; paid: number; pending: number };

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const isPaid = (o: Order) => o.status === "PAID" || o.status === "SHIPPED";
const sum = (orders: Order[]) => orders.reduce((total, o) => total + o.totalAmount, 0);

/** Ventes des `days` derniers jours (aujourd'hui compris), comparées à la période d'avant. */
export function salesSummary(orders: Order[], days: number, now = new Date()) {
  const today = startOfDay(now);
  const from = new Date(today.getFullYear(), today.getMonth(), today.getDate() - days + 1);
  const before = new Date(from.getFullYear(), from.getMonth(), from.getDate() - days);
  const active = orders.filter((o) => o.status !== "CANCELLED");
  const current = active.filter((o) => new Date(o.createdAt) >= from);
  const previous = active.filter((o) => new Date(o.createdAt) >= before && new Date(o.createdAt) < from);

  const series: DayPoint[] = Array.from({ length: days }, (_, i) => ({
    date: new Date(from.getFullYear(), from.getMonth(), from.getDate() + i),
    paid: 0,
    pending: 0,
  }));
  for (const o of current) {
    const point = series[Math.round((startOfDay(new Date(o.createdAt)).getTime() - from.getTime()) / DAY)];
    if (point) point[isPaid(o) ? "paid" : "pending"] += o.totalAmount;
  }

  const sold = new Map<string, number>();
  for (const item of current.flatMap((o) => o.items)) {
    sold.set(item.product.name, (sold.get(item.product.name) ?? 0) + item.quantity);
  }

  return {
    series,
    paid: sum(current.filter(isPaid)),
    previousPaid: sum(previous.filter(isPaid)),
    pending: sum(current.filter((o) => !isPaid(o))),
    count: current.length,
    average: current.length ? Math.round(sum(current) / current.length) : 0,
    top: [...sold].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, quantity]) => ({ name, quantity })),
  };
}

export const upcomingBookings = (bookings: Booking[], now = new Date()) =>
  bookings
    .filter((b) => b.status !== "CANCELLED" && new Date(b.date) >= now)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

export type Todo = { id: string; kind: "order" | "booking" | "agent" | "stock"; title: string; detail: string; href: string; action: string };

const plural = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`;

/** Ce qui attend une action du commerçant, du plus bloquant au moins urgent. */
export function todos(data: { agents: Agent[]; orders: Order[]; bookings: Booking[]; products: Product[] }, now = new Date()): Todo[] {
  const list: Todo[] = [];
  const offline = data.agents.filter((a) => a.status !== "CONNECTED");
  const pending = data.orders.filter((o) => o.status === "PENDING");
  const toShip = data.orders.filter((o) => o.status === "PAID");
  const toConfirm = upcomingBookings(data.bookings, now).filter((b) => b.status === "PENDING");
  const low = data.products.filter((p) => p.stock <= LOW_STOCK);

  if (offline.length) {
    list.push({ id: "agents", kind: "agent", title: plural(offline.length, "agent hors ligne", "agents hors ligne"), detail: `${offline.map((a) => a.name).slice(0, 3).join(", ")} : vos clients n'ont pas de réponse.`, href: offline.length === 1 ? `/dashboard/agents/${offline[0].id}` : "/dashboard/agents", action: "Reconnecter" });
  }
  if (pending.length) {
    list.push({ id: "paiements", kind: "order", title: plural(pending.length, "paiement à vérifier", "paiements à vérifier"), detail: `${formatMoney(sum(pending))} en attente.`, href: "/dashboard/orders", action: "Vérifier" });
  }
  if (toShip.length) {
    list.push({ id: "livraisons", kind: "order", title: plural(toShip.length, "commande à livrer", "commandes à livrer"), detail: toShip.map((o) => o.location).filter(Boolean).slice(0, 3).join(", ") || "Payées, pas encore expédiées.", href: "/dashboard/orders", action: "Voir" });
  }
  if (toConfirm.length) {
    list.push({ id: "reservations", kind: "booking", title: plural(toConfirm.length, "réservation à confirmer", "réservations à confirmer"), detail: toConfirm.map((b) => b.clientName).slice(0, 3).join(", "), href: "/dashboard/event", action: "Confirmer" });
  }
  if (low.length) {
    list.push({ id: "stock", kind: "stock", title: plural(low.length, "article bientôt épuisé", "articles bientôt épuisés"), detail: low.slice(0, 3).map((p) => `${p.name} (${p.stock})`).join(", "), href: "/dashboard/products", action: "Réapprovisionner" });
  }
  return list;
}

// Intl met une espace fine insécable, absente de certaines polices
export const formatNumber = (n: number) => new Intl.NumberFormat("fr-FR").format(n).replace(/\u202f/g, "\u00a0");
export const formatMoney = (n: number) => `${formatNumber(n)}\u00a0FCFA`;
