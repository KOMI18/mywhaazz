"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Share, Stat } from "@/components/admin/stat";
import { UserList } from "@/components/admin/user-list";
import { Empty, Loading, PageHeader, panel, Section, Tabs } from "@/components/dashboard/ui";
import { apiErrorMessage } from "@/lib/api";
import { formatMoney, formatNumber } from "@/lib/dashboard";
import { PLANS } from "@/lib/plans";
import { cn } from "@/lib/utils";
import { AdminService, AdminStats, StatDay } from "@/services/admin.service";

const ActivityChart = dynamic(() => import("@/components/admin/activity-chart").then((m) => m.ActivityChart), {
  ssr: false,
  loading: () => <div className="h-72 animate-pulse rounded-xl bg-white/5" />,
});

type Metric = Exclude<keyof StatDay, "day">;
const METRICS: { value: Metric; label: string }[] = [
  { value: "signups", label: "Inscriptions" },
  { value: "active", label: "Commerçants actifs" },
  { value: "orders", label: "Commandes" },
  { value: "revenue", label: "Revenus" },
];
const PERIODS = [{ value: "7", label: "7 jours" }, { value: "30", label: "30 jours" }, { value: "90", label: "90 jours" }] as const;

const before = ({ previous }: { previous: number }, days: number, format = formatNumber) => `${format(previous)} les ${days} jours d'avant`;

export default function AdminPage() {
  const [days, setDays] = useState<"7" | "30" | "90">("30");
  const [metric, setMetric] = useState<Metric>("signups");
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let current = true;
    AdminService.stats(Number(days))
      .then((s) => { if (current) { setStats(s); setError(""); } })
      .catch((e) => { if (current) setError(apiErrorMessage(e, "Actualisez la page dans un instant.")); });
    return () => { current = false; };
  }, [days]);

  if (error) return <Empty title="Impossible d'afficher l'administration">{error}</Empty>;
  if (!stats) return <Loading label="Chargement des statistiques" />;

  const { users, steps } = stats;
  return (
    <div className="space-y-8 pb-10">
      <PageHeader title="Administration" intro="Tous les commerçants inscrits sur Whaazz.">
        <Tabs label="Période" options={[...PERIODS]} value={days} onChange={setDays} />
      </PageHeader>

      <section aria-label={`Sur ${stats.days} jours`}>
        <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Stat label="Nouveaux commerçants" value={formatNumber(users.signups.value)} note={before(users.signups, stats.days)} />
          <Stat label="Commerçants actifs" value={formatNumber(users.active)} note={`Ont ouvert leur espace, sur ${formatNumber(users.total)} inscrits`} />
          <Stat label="Revenus des offres" value={formatMoney(stats.revenue.value)} note={before(stats.revenue, stats.days, formatMoney)} />
          <Stat label="Commandes" value={formatNumber(stats.orders.value)} note={`${formatMoney(stats.orders.amount)}, sans les annulées`} />
          <Stat label="Payé par lien" value={formatMoney(stats.online.value)} note={before(stats.online, stats.days, formatMoney)} />
          <Stat label="Rendez-vous pris" value={formatNumber(stats.bookings.value)} note={before(stats.bookings, stats.days)} />
        </dl>
      </section>

      <section aria-label="Évolution par jour" className={cn(panel, "min-w-0 space-y-5")}>
        <Tabs label="Mesure affichée" options={METRICS} value={metric} onChange={setMetric} />
        <ActivityChart
          name={METRICS.find((m) => m.value === metric)!.label}
          points={stats.series.map((d) => ({ day: d.day, value: d[metric] }))}
          format={metric === "revenue" ? formatMoney : formatNumber}
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <Section title="Progression" intro="Où en sont les inscrits, depuis le début.">
          <ul className="space-y-4">
            <Share label="Ont créé un agent" value={steps.withAgent} total={steps.signedUp} />
            <Share label="Ont servi un client" value={steps.served} total={steps.signedUp} />
            <Share label="Ont une commande ou un rendez-vous" value={steps.sold} total={steps.signedUp} />
            <Share label="Ont payé une offre" value={steps.paid} total={steps.signedUp} />
          </ul>
        </Section>
        <Section title="Offres" intro="Offre active de chaque commerçant.">
          <ul className="space-y-4">{PLANS.map((p) => <Share key={p.id} label={p.name} value={stats.plans[p.id]} total={users.total} />)}</ul>
        </Section>
        <Section title="Aujourd'hui" intro="Situation en ce moment.">
          <dl className="divide-y divide-white/10 text-[15px]">
            {[
              ["Agents en ligne", `${formatNumber(stats.agents.connected)} sur ${formatNumber(stats.agents.total)}`],
              ["Clients servis ce mois", formatNumber(stats.contactsThisMonth)],
              ["Revenus depuis le début", formatMoney(stats.revenue.total)],
              ["Offres finies sous 7 jours", formatNumber(stats.expiring)],
              ["Comptes suspendus", formatNumber(stats.suspended)],
              ["Dû aux commerçants", formatMoney(stats.owed)],
              ["Retraits en cours", stats.payoutsOpen.count ? `${formatMoney(stats.payoutsOpen.amount)} (${stats.payoutsOpen.count})` : "Aucun"],
            ].map(([label, value]) => <div key={label} className="flex flex-wrap justify-between gap-x-4 py-3 first:pt-0 last:pb-0"><dt className="text-zinc-400">{label}</dt><dd className="font-semibold tabular-nums text-white">{value}</dd></div>)}
          </dl>
        </Section>
      </div>

      <UserList />
    </div>
  );
}
