"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { CalendarCheck, CheckCircle2, PackageOpen, RefreshCw, Smartphone, Wallet } from "lucide-react";
import { formatMoney, formatNumber, salesSummary, Todo, todos, upcomingBookings } from "@/lib/dashboard";
import { cn } from "@/lib/utils";
import { AgentService } from "@/services/agent.service";
import { BookingService } from "@/services/booking.service";
import { OrderService } from "@/services/order.service";
import { ProductService } from "@/services/produit.service";
import { useUserAuthStore } from "@/store/userAuthStore";
import { Agent } from "@/types/agent";
import { Booking } from "@/types/booking";
import { Order } from "@/types/order";
import { Product } from "@/types/product";

const SalesChart = dynamic(() => import("@/components/dashboard-sales-chart").then((m) => m.SalesChart), {
  ssr: false,
  loading: () => <div className="h-[340px] animate-pulse rounded-xl bg-white/5" />,
});

type Data = { agents: Agent[]; orders: Order[]; bookings: Booking[]; products: Product[]; failed: string[] };

const panel = "rounded-2xl bg-[#12201a] p-5 sm:p-6";
const heading = "font-display text-xl font-bold tracking-tight text-white";
const focus = "outline-none focus-visible:ring-2 focus-visible:ring-[#f5b52e]";
const icons: Record<Todo["kind"], typeof Wallet> = { order: Wallet, booking: CalendarCheck, agent: Smartphone, stock: PackageOpen };

async function loadData(sells: boolean, books: boolean): Promise<Data> {
  const failed: string[] = [];
  const get = async <T,>(name: string, enabled: boolean, call: () => Promise<T[]>): Promise<T[]> => {
    if (!enabled) return [];
    try {
      return await call();
    } catch {
      failed.push(name);
      return [];
    }
  };
  const [agents, orders, bookings, products] = await Promise.all([
    get("agents", true, AgentService.getAll),
    get("commandes", sells, OrderService.getAll),
    get("réservations", books, BookingService.getbooking),
    get("produits", sells, async () => (await ProductService.getAll()).products),
  ]);
  return { agents, orders, bookings, products, failed };
}

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="border-t-2 border-white/20 pt-4">
      <dt className="text-[15px] text-zinc-400">{label}</dt>
      <dd className="mt-1 font-display text-3xl font-bold tracking-tight text-white">{value}</dd>
      {note && <dd className="mt-1 text-sm text-zinc-400">{note}</dd>}
    </div>
  );
}

export default function DashboardPage() {
  const user = useUserAuthStore((s) => s.user);
  // Sans profil en mémoire (stockage du navigateur vidé), on charge tout : l'API filtre par compte
  const sells = user?.module?.includes("salling_product") ?? true;
  const books = user?.module?.includes("booking_management") ?? true;
  const [data, setData] = useState<Data | null>(null);
  const [days, setDays] = useState(7);

  const load = useCallback(async () => setData(await loadData(sells, books)), [sells, books]);
  useEffect(() => {
    let current = true;
    loadData(sells, books).then((d) => { if (current) setData(d); });
    return () => { current = false; };
  }, [sells, books]);

  const sales = useMemo(() => salesSummary(data?.orders ?? [], days), [data, days]);

  if (!data) {
    return (
      <div role="status" className="space-y-6">
        <span className="sr-only">Chargement du tableau de bord</span>
        <div className="h-10 w-64 animate-pulse rounded-lg bg-white/5" />
        <div className="h-48 animate-pulse rounded-2xl bg-white/5" />
        <div className="h-80 animate-pulse rounded-2xl bg-white/5" />
      </div>
    );
  }

  const todo = todos(data);
  const next = upcomingBookings(data.bookings);
  const online = data.agents.filter((a) => a.status === "CONNECTED").length;
  const agentsKnown = !data.failed.includes("agents");
  const change = sales.previousPaid ? Math.round(((sales.paid - sales.previousPaid) / sales.previousPaid) * 100) : null;

  return (
    <div className="space-y-8 pb-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">Bonjour{user?.name ? ` ${user.name.split(" ")[0]}` : ""}</h1>
          <p className="mt-1 text-zinc-400">{new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}</p>
        </div>
        <button type="button" onClick={load} className={cn("inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 px-4 text-[15px] font-medium text-white hover:bg-white/5", focus)}>
          <RefreshCw className="size-4" aria-hidden="true" /> Actualiser
        </button>
      </header>

      {data.failed.length > 0 && (
        <p role="alert" className="rounded-xl bg-[#c98a12]/20 px-4 py-3 text-[15px] text-[#ffe2a3]">
          Certaines données n&apos;ont pas pu être chargées ({data.failed.join(", ")}). Actualisez dans un instant.
        </p>
      )}

      {agentsKnown && data.agents.length === 0 ? (
        <section className="rounded-2xl bg-[#0b3b2d] p-8 sm:p-10">
          <h2 className="max-w-[20ch] font-display text-3xl font-bold tracking-tight text-white">Créez votre premier agent pour commencer</h2>
          <p className="mt-3 max-w-[52ch] text-lg text-white/80">Décrivez votre commerce, scannez un QR code, et vos clients reçoivent une réponse sur WhatsApp.</p>
          <Link href="/bienvenue" className={cn("mt-6 inline-flex h-12 items-center rounded-xl bg-[#f5b52e] px-6 font-semibold text-[#072a20] hover:bg-[#ffc84f]", focus)}>Créer mon agent</Link>
        </section>
      ) : (
        <section aria-labelledby="a-traiter" className={panel}>
          <h2 id="a-traiter" className={heading}>À traiter</h2>
          {todo.length === 0 ? (
            <p className="mt-4 flex items-center gap-3 text-zinc-300"><CheckCircle2 className="size-5 text-emerald-400" aria-hidden="true" /> {data.failed.length ? "Rien à signaler dans les données chargées." : "Tout est à jour. Rien ne vous attend."}</p>
          ) : (
            <ul className="mt-2 divide-y divide-white/10">
              {todo.map((t) => {
                const Icon = icons[t.kind];
                return (
                  <li key={t.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
                    <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", t.kind === "agent" ? "bg-[#c0392b]/25 text-[#ffb4a9]" : "bg-[#f5b52e]/15 text-[#f5b52e]")}><Icon className="size-5" aria-hidden="true" /></span>
                    <div className="min-w-0 flex-1 basis-40">
                      <p className="font-semibold text-white">{t.title}</p>
                      <p className="truncate text-[15px] text-zinc-400">{t.detail}</p>
                    </div>
                    <Link href={t.href} className={cn("inline-flex h-11 items-center rounded-xl bg-white/10 px-4 text-[15px] font-semibold text-white hover:bg-white/15", focus)}>{t.action}</Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}

      {sells && !data.failed.includes("commandes") && (
        <section aria-labelledby="ventes" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 id="ventes" className={heading}>Ventes</h2>
            <div role="group" aria-label="Période" className="flex rounded-xl bg-[#12201a] p-1">
              {[7, 30].map((d) => (
                <button key={d} type="button" aria-pressed={days === d} onClick={() => setDays(d)} className={cn("h-10 rounded-lg px-4 text-[15px] font-medium", focus, days === d ? "bg-white/15 text-white" : "text-zinc-400 hover:text-white")}>{d} jours</button>
              ))}
            </div>
          </div>
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Encaissé" value={formatMoney(sales.paid)} note={change === null ? undefined : `${change > 0 ? "+" : ""}${change} % par rapport aux ${days} jours d'avant`} />
            <Stat label="À encaisser" value={formatMoney(sales.pending)} />
            <Stat label="Commandes" value={formatNumber(sales.count)} />
            <Stat label="Panier moyen" value={sales.count ? formatMoney(sales.average) : "Aucun"} />
          </dl>
          <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
            <div className={cn(panel, "min-w-0")}>
              {sales.count ? <SalesChart series={sales.series} /> : (
                <div className="grid min-h-56 place-items-center text-center">
                  <div>
                    <p className="font-semibold text-white">Aucune commande sur {days} jours</p>
                    <p className="mt-1 text-zinc-400">{data.products.length ? "Les ventes de vos agents s'afficheront ici." : <>Ajoutez d&apos;abord vos articles : <Link href="/dashboard/products" className="font-semibold text-white underline underline-offset-4">ouvrir le catalogue</Link></>}</p>
                  </div>
                </div>
              )}
            </div>
            <div className={panel}>
              <h3 className="font-semibold text-white">Articles les plus vendus</h3>
              {sales.top.length ? (
                <ol className="mt-3 divide-y divide-white/10">
                  {sales.top.map((p) => <li key={p.name} className="flex justify-between gap-4 py-3 text-[15px]"><span className="truncate text-zinc-300">{p.name}</span><span className="font-semibold tabular-nums text-white">{formatNumber(p.quantity)}</span></li>)}
                </ol>
              ) : <p className="mt-3 text-[15px] text-zinc-400">Pas encore de vente sur cette période.</p>}
            </div>
          </div>
        </section>
      )}

      <div className={cn("grid gap-6", books && "lg:grid-cols-2")}>
        {books && !data.failed.includes("réservations") && (
          <section aria-labelledby="rdv" className={panel}>
            <h2 id="rdv" className={heading}>Prochains rendez-vous</h2>
            {next.length ? (
              <ul className="mt-3 divide-y divide-white/10">
                {next.slice(0, 5).map((b) => (
                  <li key={b.id} className="flex items-center justify-between gap-4 py-3.5">
                    <div className="min-w-0"><p className="truncate font-semibold text-white">{b.clientName}</p><p className="truncate text-[15px] text-zinc-400">{b.serviceTitle}{b.status === "PENDING" ? ", à confirmer" : ""}</p></div>
                    <p className="shrink-0 text-right text-[15px] text-zinc-300">{new Date(b.date).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" })}<br /><span className="font-semibold tabular-nums text-white">{b.timeSlot}</span></p>
                  </li>
                ))}
              </ul>
            ) : <p className="mt-3 text-zinc-400">Aucun rendez-vous à venir. <Link href="/dashboard/booking" className="font-semibold text-white underline underline-offset-4">Gérer mon planning</Link></p>}
          </section>
        )}
        {agentsKnown && data.agents.length > 0 && (
          <section aria-labelledby="agents" className={panel}>
            <h2 id="agents" className={heading}>Agents <span className="text-base font-medium text-zinc-400">{online} en ligne sur {data.agents.length}</span></h2>
            <ul className="mt-3 divide-y divide-white/10">
              {data.agents.map((a) => (
                <li key={a.id}>
                  <Link href={`/dashboard/agents/${a.id}`} className={cn("flex items-center justify-between gap-4 rounded-lg py-3.5 hover:text-white", focus)}>
                    <span className="truncate font-semibold text-white">{a.name}</span>
                    <span className="flex shrink-0 items-center gap-2 text-[15px] text-zinc-300">
                      <span aria-hidden="true" className={cn("size-2.5 rounded-full", a.status === "CONNECTED" ? "bg-emerald-400" : "border-2 border-[#ffb4a9]")} />
                      {a.status === "CONNECTED" ? "En ligne" : a.status === "CONNECTING" ? "Connexion en cours" : "Hors ligne"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
