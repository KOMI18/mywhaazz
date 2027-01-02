"use client";

import { useState } from "react";
import { CtaLink } from "@/components/site/chrome";
import { formatNumber } from "@/lib/dashboard";
import { agentsLabel, DURATIONS, MAX_PAYMENT, PLANS, planPrice } from "@/lib/plans";
import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Offres, avec le prix de la période choisie. */
export function PlanCards() {
  const [duration, setDuration] = useState(DURATIONS[0]);
  const { months, discount } = duration;
  return (
    <>
      <div role="group" aria-label="Période de paiement" className="mt-10 grid grid-cols-4 gap-1 rounded-2xl border border-line bg-white p-1 sm:w-fit">
        {DURATIONS.map((d) => {
          const on = d.months === months;
          return (
            <button
              key={d.months} type="button" aria-pressed={on} onClick={() => setDuration(d)}
              className={cn("flex min-h-14 flex-col items-center justify-center rounded-xl px-2 font-semibold outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 sm:px-7", on ? "bg-forest text-paper" : "text-ink hover:bg-mint")}
            >
              <span className="whitespace-nowrap">{d.months} mois</span>
              {d.discount > 0 && <span className={cn("whitespace-nowrap text-sm font-bold", on ? "text-mango" : "text-leaf")}>-{d.discount} %</span>}
            </button>
          );
        })}
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((p) => {
          const main = p.id === "COMMERCE";
          const price = planPrice(p, duration);
          const soft = main ? "text-paper/80" : "text-soft";
          const reduced = p.price > 0 && discount > 0;
          return (
            <li key={p.id} className={cn("flex flex-col rounded-[24px] p-6", main ? "bg-forest text-paper" : "border border-line bg-white")}>
              <h2 className="font-display text-xl font-bold">{p.name}</h2>
              <p className={cn("mt-2 lg:min-h-18", soft)}>{p.pitch}</p>
              <div className={cn("mt-6", discount > 0 && (p.price > 0 ? "min-h-25" : "sm:min-h-25"))}>
                {reduced && (
                  <p className="mb-1 flex items-center gap-2">
                    <s className={cn("tabular-nums", soft)}><span className="sr-only">Au lieu de </span>{formatNumber(p.price * months)}</s>
                    <span className={cn("rounded-full px-2.5 py-0.5 text-sm font-bold", main ? "bg-mango text-forest-deep" : "bg-mint text-forest")}>-{discount} %</span>
                  </p>
                )}
                <p className="font-display text-4xl font-bold tracking-tight tabular-nums">{formatNumber(price)}<span className="ml-1.5 whitespace-nowrap font-sans text-base font-medium tracking-normal">FCFA{p.price > 0 && months === 1 && " / mois"}</span></p>
                {reduced && <p className={cn("mt-1 tabular-nums", soft)}>{months} mois, soit {formatNumber(price / months)}/mois</p>}
              </div>
              <ul className={cn("my-6 space-y-2 border-t pt-5 font-semibold", main ? "border-paper/25" : "border-line")}>
                <li>{p.contacts} clients par mois</li>
                <li>{agentsLabel(p.agents)}</li>
              </ul>
              {price > MAX_PAYMENT && <p className="mb-4 text-sm text-soft">Ce montant dépasse la limite Mobile Money : <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4">écrivez-nous</a>.</p>}
              <CtaLink href="/auth/register" tone={main ? "mango" : "line"} className="mt-auto px-4">{p.price ? `Choisir ${p.name}` : "Commencer"}</CtaLink>
            </li>
          );
        })}
      </ul>
    </>
  );
}
