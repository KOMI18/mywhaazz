"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Busy, button, Choices, Empty, field, Labeled, Loading, PageHeader, Pill, Section } from "@/components/dashboard/ui";
import { PayForm, PendingPayment } from "@/components/dashboard/pay-plan";
import { apiErrorMessage } from "@/lib/api";
import { formatMoney } from "@/lib/dashboard";
import { agentsLabel, Plan, planById, PlanId, PLANS } from "@/lib/plans";
import { cn } from "@/lib/utils";
import { Account, AccountService, Payment } from "@/services/account.service";
import { useUserAuthStore } from "@/store/userAuthStore";

const ACTIVITIES = [
  { value: "salling_product", label: "Je vends des produits", detail: "Catalogue, stock et commandes." },
  { value: "booking_management", label: "Je reçois sur rendez-vous", detail: "Prestations, créneaux et réservations." },
];
const isActivity = (m: string) => ACTIVITIES.some((a) => a.value === m);

function Meter({ label, used, max, alert }: { label: string; used: number; max: number; alert?: boolean }) {
  const full = alert && used >= max;
  return (
    <div>
      <div className="flex justify-between gap-4 text-[15px]"><span className="text-zinc-300">{label}</span><span className="font-semibold tabular-nums text-white">{used} sur {max}</span></div>
      <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.min(used, max)} className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
        <div className={cn("h-full rounded-full", full ? "bg-[#ffb4a9]" : "bg-emerald-400")} style={{ width: `${Math.min(100, (used / max) * 100)}%` }} />
      </div>
    </div>
  );
}

function Profile({ account, onSaved }: { account: Account; onSaved: () => void }) {
  const [name, setName] = useState(account.name ?? "");
  const [activities, setActivities] = useState(account.module.filter(isActivity));
  const [busy, setBusy] = useState(false);
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      // Les autres options choisies à l'inscription sont conservées
      const user = await AccountService.update({ name, modules: [...account.module.filter((m) => !isActivity(m)), ...activities] });
      useUserAuthStore.setState({ user });
      toast.success("Profil enregistré.");
      onSaved();
    } catch (err) {
      toast.error(apiErrorMessage(err, "Impossible d'enregistrer le profil."));
    }
    setBusy(false);
  };
  return (
    <Section title="Profil et activité" intro="Votre activité détermine les pages affichées dans le menu.">
      <form onSubmit={save} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Labeled label="Votre nom"><input required maxLength={100} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={cn(field, "h-12")} /></Labeled>
          <Labeled label="Adresse email" hint="Elle sert à vous connecter."><input readOnly value={account.email} className={cn(field, "h-12 text-zinc-400")} /></Labeled>
        </div>
        <Choices legend="Votre activité" name="activity" multiple options={ACTIVITIES} value={activities} onChange={setActivities} />
        <button type="submit" disabled={busy} className={button.primary}>{busy && <Busy />} Enregistrer le profil</button>
      </form>
    </Section>
  );
}

function Password() {
  const [current, setCurrent] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await AccountService.changePassword(current, password);
      setCurrent("");
      setPassword("");
      toast.success("Mot de passe modifié.");
    } catch (err) {
      toast.error(apiErrorMessage(err, "Impossible de modifier le mot de passe."));
    }
    setBusy(false);
  };
  return (
    <Section title="Mot de passe">
      <form onSubmit={save} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Labeled label="Mot de passe actuel"><input type="password" required autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} className={cn(field, "h-12")} /></Labeled>
          <Labeled label="Nouveau mot de passe" hint="8 caractères minimum."><input type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className={cn(field, "h-12")} /></Labeled>
        </div>
        <button type="submit" disabled={busy} className={button.quiet}>{busy && <Busy />} Changer le mot de passe</button>
      </form>
    </Section>
  );
}

const formatDate = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
const PAYMENT_STATUS = { PENDING: { label: "En attente", tone: "wait" }, SUCCESS: { label: "Payé", tone: "good" }, FAILED: { label: "Non abouti", tone: "bad" } } as const;

function Offer({ account, onChanged }: { account: Account; onChanged: () => void }) {
  const [paying, setPaying] = useState<PlanId | null>(null);
  const [started, setStarted] = useState<Payment | null>(null);
  const plan = planById(account.plan);
  const until = account.planUntil && formatDate(account.planUntil);
  const pending = started ?? account.payments.find((p) => p.status === "PENDING");
  const done = useCallback(() => { setStarted(null); onChanged(); }, [onChanged]);
  // Même règle que l'API : renouveler son offre ou en prendre une plus grande
  const canBuy = (p: Plan) => p.price > plan.price || (p.id === plan.id && Boolean(until));
  return (
    <Section title={`Offre ${plan.name}`} intro={until ? `Active jusqu'au ${until}. Sans renouvellement, le compte repasse ensuite à l'offre Découverte.` : undefined}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Meter label="Clients servis ce mois-ci" used={account.usage.contacts} max={account.limits.contacts} alert />
        <Meter label="Agents" used={account.usage.agents} max={account.limits.agents} />
      </div>
      {account.usage.contacts >= account.limits.contacts && <p role="alert" className="mt-5 rounded-xl bg-[#c0392b]/25 px-4 py-3 text-[#ffd5ce]">Limite atteinte : vos agents ne répondent plus aux nouveaux clients jusqu&apos;au mois prochain.</p>}
      {pending && <PendingPayment payment={pending} onDone={done} />}
      <ul className="mt-6 divide-y divide-white/10 border-t border-white/10">
        {PLANS.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
            <div className="min-w-0 flex-1 basis-52">
              <p className="font-semibold text-white">{p.name}</p>
              <p className="text-[15px] text-zinc-400">{p.contacts} clients par mois, {agentsLabel(p.agents)}</p>
            </div>
            <p className="font-semibold tabular-nums text-white">{p.price ? `${formatMoney(p.price)} / mois` : "Gratuit"}</p>
            <div className="flex w-full sm:w-40 sm:justify-end">
              {canBuy(p)
                ? paying !== p.id && <button type="button" disabled={Boolean(pending)} onClick={() => setPaying(p.id)} className={cn(button.quiet, "w-full sm:w-auto")}>{p.id === plan.id ? "Renouveler" : "Choisir"}</button>
                : p.id === plan.id && <Pill tone="good">Offre actuelle</Pill>}
            </div>
            {paying === p.id && !pending && <PayForm plan={p} onCancel={() => setPaying(null)} onStarted={(payment) => { setPaying(null); setStarted(payment); }} />}
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Payments({ payments }: { payments: Payment[] }) {
  return (
    <Section title="Paiements">
      <ul className="divide-y divide-white/10">
        {payments.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0">
            <div>
              <p className="font-semibold text-white">Offre {planById(p.plan).name}, {p.months ?? 1} mois, {formatMoney(p.amount)}</p>
              <p className="text-[15px] text-zinc-400">{formatDate(p.createdAt)}{p.status === "FAILED" && p.failure && ` : ${p.failure}`}</p>
            </div>
            <Pill tone={PAYMENT_STATUS[p.status].tone}>{PAYMENT_STATUS[p.status].label}</Pill>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default function SettingsPage() {
  const [account, setAccount] = useState<Account | null>(null);
  const [failed, setFailed] = useState(false);
  const load = useCallback(() => { AccountService.get().then(setAccount).catch(() => setFailed(true)); }, []);
  useEffect(load, [load]);

  return (
    <div className="max-w-4xl space-y-6 pb-10">
      <PageHeader title="Paramètres" />
      {account ? <><Offer account={account} onChanged={load} />{account.payments.length > 0 && <Payments payments={account.payments} />}<Profile account={account} onSaved={load} /><Password /></>
        : failed ? <Empty title="Impossible de charger votre compte">Actualisez la page dans un instant.</Empty>
        : <Loading label="Chargement des paramètres" />}
    </div>
  );
}
