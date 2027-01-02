"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Busy, button, Choices, field, Labeled } from "@/components/dashboard/ui";
import { apiErrorMessage } from "@/lib/api";
import { formatMoney } from "@/lib/dashboard";
import { formatPhone } from "@/lib/phone";
import { DURATIONS, MAX_PAYMENT, Plan, planById, planPrice } from "@/lib/plans";
import { cn } from "@/lib/utils";
import { AccountService, Payment } from "@/services/account.service";

/** Choix de la durée, saisie du numéro Mobile Money et lancement du paiement. */
export function PayForm({ plan, onStarted, onCancel }: { plan: Plan; onStarted: (payment: Payment) => void; onCancel: () => void }) {
  const [phone, setPhone] = useState("");
  const [months, setMonths] = useState("1");
  const offers = DURATIONS.map((d) => ({ ...d, price: planPrice(plan, d) }));
  const payable = offers.filter((o) => o.price <= MAX_PAYMENT);
  const chosen = payable.find((o) => String(o.months) === months) ?? payable[0];
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const pay = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const payment = await AccountService.pay(plan.id, chosen.months, phone);
      if (payment.redirectUrl?.startsWith("https://")) return window.location.assign(payment.redirectUrl);
      onStarted(payment);
    } catch (err) {
      setError(apiErrorMessage(err, "Le paiement n'a pas pu être lancé."));
      setBusy(false);
    }
  };
  return (
    <form onSubmit={pay} className="w-full rounded-xl bg-white/5 p-4">
      <Choices
        legend="Durée" name={`duration-${plan.id}`} value={[String(chosen.months)]} onChange={([value]) => setMonths(value)}
        options={payable.map((o) => ({
          value: String(o.months), label: `${o.months} mois, ${formatMoney(o.price)}`,
          detail: o.discount ? `Vous économisez ${formatMoney(plan.price * o.months - o.price)} (${o.discount} %).` : "Sans remise.",
        }))}
      />
      {payable.length < offers.length && <p className="mt-3 text-sm text-zinc-400">Pour 12 mois ({formatMoney(offers[offers.length - 1].price)}), le montant dépasse la limite Mobile Money : écrivez à <a href="mailto:contact@invity.site" className="underline underline-offset-4">contact@invity.site</a>.</p>}
      <div className="mt-4" />
      <Labeled label="Numéro qui paie" hint="MTN Mobile Money ou Orange Money, au Cameroun.">
        <input required autoFocus type="tel" inputMode="tel" autoComplete="tel" placeholder="6XX XX XX XX" value={phone} aria-invalid={Boolean(error)} onChange={(e) => setPhone(e.target.value)} className={cn(field, "h-12")} />
      </Labeled>
      {error && <p role="alert" className="mt-3 text-[#ffb4a9]">{error}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="submit" disabled={busy} className={button.primary}>{busy && <Busy />} Payer {formatMoney(chosen.price)}</button>
        <button type="button" disabled={busy} onClick={onCancel} className={button.quiet}>Annuler</button>
      </div>
      <p className="mt-3 text-sm text-zinc-400">Paiement unique pour {chosen.months} mois, sans renouvellement automatique. Le temps déjà payé n&apos;est pas perdu.</p>
    </form>
  );
}

/** Attend la validation sur le téléphone, puis prévient. */
export function PendingPayment({ payment, onDone }: { payment: Payment; onDone: () => void }) {
  const { id, plan, amount, phone, token } = payment;
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => box.current?.scrollIntoView({ block: "center" }), []);
  useEffect(() => {
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    const check = async () => {
      const state = await AccountService.payment(id).catch(() => null);
      if (stopped) return;
      if (!state || state.status === "PENDING") {
        timer = setTimeout(check, 4000);
        return;
      }
      if (state.status === "SUCCESS") toast.success(`Paiement reçu. L'offre ${planById(plan).name} est active.`);
      else toast.error(`Paiement non abouti. ${state.failure ?? ""}`);
      onDone();
    };
    timer = setTimeout(check, 2000);
    return () => { stopped = true; clearTimeout(timer); };
  }, [id, plan, onDone]);
  return (
    <div ref={box} role="status" className="mt-5 flex gap-3 rounded-xl bg-[#f5b52e]/15 p-4 text-[#ffe3a6]">
      <span className="mt-1 shrink-0"><Busy /></span>
      <div>
        <p className="font-semibold text-white">Validez le paiement de {formatMoney(amount)} sur votre téléphone</p>
        <p className="mt-1">Une demande a été envoyée au {formatPhone(phone)}. Entrez votre code secret Mobile Money pour activer l&apos;offre {planById(plan).name}.</p>
        {token && <p className="mt-1">Référence : {token}</p>}
      </div>
    </div>
  );
}
