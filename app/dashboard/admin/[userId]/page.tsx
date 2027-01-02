"use client";

import Link from "next/link";
import { use, useCallback, useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Actions } from "@/components/admin/actions";
import { CustomerList } from "@/components/admin/customer-list";
import { formatDay, lastSeen } from "@/components/admin/format";
import { Stat } from "@/components/admin/stat";
import { Empty, focusRing, Loading, PageHeader, Pill, Section, Tone } from "@/components/dashboard/ui";
import { apiErrorMessage } from "@/lib/api";
import { formatMoney, formatNumber } from "@/lib/dashboard";
import { formatPhone } from "@/lib/phone";
import { planById } from "@/lib/plans";
import { cn } from "@/lib/utils";
import { AdminService, AdminUser } from "@/services/admin.service";
import { OPERATORS } from "@/services/wallet.service";

const STATUS: Record<string, { label: string; tone: Tone }> = {
  CONNECTED: { label: "En ligne", tone: "good" }, CONNECTING: { label: "Connexion en cours", tone: "wait" }, DISCONNECTED: { label: "Hors ligne", tone: "bad" },
  PENDING: { label: "En attente", tone: "wait" }, PAID: { label: "Payée", tone: "good" }, SHIPPED: { label: "Expédiée", tone: "good" }, CANCELLED: { label: "Annulé", tone: "bad" },
  CONFIRMED: { label: "Confirmé", tone: "good" },
  SUCCESS: { label: "Réussi", tone: "good" }, FAILED: { label: "Non abouti", tone: "bad" },
  REQUESTED: { label: "En attente", tone: "wait" }, AWAITING_APPROVAL: { label: "À valider", tone: "wait" }, PROCESSING: { label: "En cours d'envoi", tone: "info" },
};
type Event = { key: string; at: string; title: string; detail?: string; status?: string };

/** Tout ce que le commerçant et ses agents ont fait, du plus récent au plus ancien. */
const timeline = (u: AdminUser): Event[] => [
  { key: "inscription", at: u.createdAt, title: "Inscription" },
  ...u.agents.map((a) => ({ key: `a${a.id}`, at: a.createdAt, title: `Agent créé : ${a.name}`, detail: a.businessName })),
  ...u.adminActions.map((a) => ({ key: `x${a.id}`, at: a.createdAt, title: a.title, detail: [a.detail, `par ${a.admin}`].filter(Boolean).join(", ") })),
  ...u.payments.map((p) => ({ key: `p${p.id}`, at: p.createdAt, title: `Paiement de l'offre ${planById(p.plan).name}`, detail: [`${p.months} mois`, formatMoney(p.amount), formatPhone(p.phone), p.failure].filter(Boolean).join(", "), status: p.status })),
  ...u.payouts.map((p) => ({ key: `r${p.id}`, at: p.createdAt, title: "Retrait demandé", detail: [formatMoney(p.amount), OPERATORS.find((o) => o.value === p.operator)?.label, p.failure].filter(Boolean).join(", "), status: p.status })),
  ...u.orders.map((o) => ({ key: `o${o.id}`, at: o.createdAt, title: `Commande n° ${o.id}`, detail: [formatMoney(o.totalAmount), o.paidOnlineAt && "payée par lien", o.customer_name, o.customerPhone && formatPhone(o.customerPhone), o.location].filter(Boolean).join(", "), status: o.status })),
  ...u.bookings.map((b) => ({ key: `b${b.id}`, at: b.createdAt, title: `Rendez-vous : ${b.title}`, detail: `prévu le ${formatDay(b.startDate)}, ${b.customerName}, ${formatPhone(b.customerPhone)}`, status: b.status })),
].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 50);

const monthName = (month: string) => new Date(`${month}-15T12:00:00`).toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
const MODULES: Record<string, string> = { salling_product: "Vente", booking_management: "Réservations" };

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="divide-y divide-white/10 text-[15px]">
      {rows.map(([label, value]) => <div key={label} className="flex flex-wrap justify-between gap-x-4 py-3 first:pt-0 last:pb-0"><dt className="text-zinc-400">{label}</dt><dd className="font-semibold tabular-nums text-white">{value}</dd></div>)}
    </dl>
  );
}

export default function AdminUserPage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = use(params);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [error, setError] = useState("");
  const load = useCallback(() => {
    AdminService.user(userId).then(setUser).catch((e) => setError(apiErrorMessage(e, "Actualisez la page dans un instant.")));
  }, [userId]);
  useEffect(load, [load]);

  const back = <Link href="/dashboard/admin" className={cn("inline-flex items-center gap-2 rounded-lg py-1 text-[15px] font-medium text-zinc-400 hover:text-white", focusRing)}><ArrowLeft className="size-4" aria-hidden="true" /> Administration</Link>;
  if (error) return <div className="space-y-6">{back}<Empty title="Impossible d'afficher ce commerçant">{error}</Empty></div>;
  if (!user) return <Loading label="Chargement du commerçant" />;

  return (
    <div className="space-y-6 pb-10">
      {back}
      <PageHeader title={user.name || user.email} intro={<><a href={`mailto:${user.email}`} className="break-all underline underline-offset-4 hover:text-white">{user.email}</a>. Inscrit le {formatDay(user.createdAt)}.</>}>
        <Pill tone={user.plan === "DECOUVERTE" ? "info" : "good"}>{planById(user.plan).name}{user.planUntil ? ` jusqu'au ${formatDay(user.planUntil)}` : ""}</Pill>
      </PageHeader>
      {user.suspendedAt && <p role="status" className="rounded-xl bg-[#c0392b]/25 px-4 py-3 text-[#ffd5ce]">Compte suspendu depuis le {formatDay(user.suspendedAt)}. Motif : {user.suspendedReason}</p>}
      <Actions user={user} onChanged={load} />

      <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Clients servis ce mois" value={`${formatNumber(user.contacts)} / ${formatNumber(user.limits.contacts)}`} />
        <Stat label="Commandes" value={formatNumber(user.totals.orders)} note={`${formatMoney(user.totals.sold)} payés ou expédiés`} />
        <Stat label="Rendez-vous" value={formatNumber(user.totals.bookings)} />
        <Stat label="Payé à Whaazz" value={formatMoney(user.totals.paid)} />
      </dl>

      <div className="grid items-start gap-6 lg:grid-cols-[3fr_2fr]">
        <div className="min-w-0 space-y-6"><CustomerList userId={user.id} /><Section title="Activité" intro="Les 50 dernières actions.">
          <ol className="divide-y divide-white/10">
            {timeline(user).map((e) => (
              <li key={e.key} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <p className="break-words font-semibold text-white">{e.title}</p>
                  <p className="break-words text-[15px] text-zinc-400">{new Date(e.at).toLocaleString("fr-FR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}{e.detail ? `, ${e.detail}` : ""}</p>
                </div>
                {e.status && <Pill tone={STATUS[e.status]?.tone ?? "info"}>{e.status === "CANCELLED" && e.key.startsWith("o") ? "Annulée" : STATUS[e.status]?.label ?? e.status}</Pill>}
              </li>
            ))}
          </ol>
        </Section></div>
        <div className="space-y-6">
          <Section title="Utilisation">
            <Rows rows={[
              ["Dernière visite", lastSeen(user.lastSeenAt)],
              ["Jours de visite sur 30", formatNumber(user.activeDays)],
              ["Activité choisie", user.modules.map((m) => MODULES[m]).filter(Boolean).join(", ") || "Aucune"],
              ["Produits au catalogue", formatNumber(user.products)],
            ]} />
          </Section>
          <Section title="Agents" intro={`${user.agents.length} sur ${user.limits.agents} avec son offre.`}>
            {user.agents.length === 0 ? <p className="text-zinc-400">Aucun agent créé.</p> : (
              <ul className="divide-y divide-white/10">
                {user.agents.map((a) => (
                  <li key={a.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0">
                    <div className="min-w-0"><p className="break-words font-semibold text-white">{a.businessName}</p><p className="break-words text-[15px] text-zinc-400">{a.name}, {a.domain}</p></div>
                    <Pill tone={STATUS[a.status].tone}>{STATUS[a.status].label}</Pill>
                  </li>
                ))}
              </ul>
            )}
          </Section>
          <Section title="Solde">
            <Rows rows={[["Total", formatMoney(user.wallet.total)], ["Disponible pour un retrait", formatMoney(user.wallet.available)], ["En attente", formatMoney(user.wallet.held)], ["Lien de paiement", user.onlinePayments ? "Activé" : "Désactivé"]]} />
          </Section>
          {user.months.length > 0 && <Section title="Clients servis par mois"><Rows rows={user.months.map((m) => [monthName(m.month), formatNumber(m.contacts)])} /></Section>}
        </div>
      </div>
    </div>
  );
}
