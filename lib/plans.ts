export type PlanId = "DECOUVERTE" | "COMMERCE" | "PRO" | "BUSINESS";
export type Plan = { id: PlanId; name: string; price: number; agents: number; contacts: number; pitch: string };

/** Offres affichées. Les limites sont appliquées par l'API (src/utils/plans.ts) : garder les deux identiques. */
export const PLANS: Plan[] = [
  { id: "DECOUVERTE", name: "Découverte", price: 0, agents: 1, contacts: 20, pitch: "Pour voir votre agent répondre à de vrais clients." },
  { id: "COMMERCE", name: "Commerce", price: 15000, agents: 1, contacts: 100, pitch: "Pour une boutique ou un salon avec un numéro WhatsApp." },
  { id: "PRO", name: "Pro", price: 35000, agents: 3, contacts: 300, pitch: "Pour plusieurs points de vente ou plusieurs activités." },
  { id: "BUSINESS", name: "Business", price: 75000, agents: 10, contacts: 800, pitch: "Pour une équipe qui gère de nombreux numéros." },
];

export const planById = (id: string) => PLANS.find((p) => p.id === id) ?? PLANS[0];
export const agentsLabel = (n: number) => `${n} agent${n > 1 ? "s" : ""} WhatsApp`;

/** Durées payables d'avance et remise en %. Mêmes valeurs que l'API (src/utils/plans.ts). */
export const DURATIONS = [
  { months: 1, discount: 0 },
  { months: 3, discount: 10 },
  { months: 6, discount: 15 },
  { months: 12, discount: 20 },
];
/** Limite d'un paiement Mobile Money chez Genuka Pay, en FCFA. */
export const MAX_PAYMENT = 500_000;
export const planPrice = (plan: Plan, { months, discount }: { months: number; discount: number }) => Math.round((plan.price * months * (100 - discount)) / 100);
