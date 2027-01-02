import type { Metadata } from "next";
import { CtaLink, Faq, faqLd, SiteFooter, SiteHeader } from "@/components/site/chrome";
import { formatNumber } from "@/lib/dashboard";
import { agentsLabel, DURATIONS, PLANS, planPrice } from "@/lib/plans";
import { CONTACT_EMAIL, jsonLd, SITE_NAME, SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const title = "Tarifs : agent IA WhatsApp dès 0 FCFA";
const description = "Commencez gratuitement avec 20 clients par mois, puis choisissez une offre à partir de 15 000 FCFA. Sans engagement, toutes les fonctions incluses.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/tarifs" }, openGraph: { title, description, url: "/tarifs", images: "/opengraph-image" } };

const included = [
  "Réponses aux messages, aux photos et aux vocaux",
  "Catalogue, stock et commandes",
  "Prestations, créneaux et rendez-vous",
  "Lien de paiement et numéro Mobile Money donnés aux clients",
  "Choix des contacts à qui l'agent répond",
  "Tableau de bord sur téléphone et ordinateur",
];

const faq = [
  { q: "Comment sont comptés les clients ?", a: "Une personne qui écrit à vos agents compte une seule fois dans le mois, quel que soit le nombre de messages échangés. Le compteur repart à zéro le premier du mois." },
  { q: "Que se passe-t-il si j'atteins la limite ?", a: "L'agent continue de répondre aux clients déjà servis ce mois-ci. Il ne répond pas aux nouveaux : leurs messages restent dans votre WhatsApp et vous pouvez leur répondre vous-même, ou passer à l'offre supérieure." },
  { q: "Comment changer d'offre ?", a: "Dans votre espace, ouvrez Paramètres, choisissez une offre et payez avec MTN Mobile Money ou Orange Money. Elle est activée dès que le paiement est validé sur votre téléphone." },
  { q: "Et si je change d'offre avant la fin ?", a: "Vous ne perdez rien : la valeur du temps qui reste est convertie en jours sur votre nouvelle offre, en plus de la durée que vous payez." },
  { q: "Suis-je engagé ?", a: "Non. Une offre se paie d'avance pour 1, 3, 6 ou 12 mois et n'est pas renouvelée automatiquement. Si vous ne la renouvelez pas, votre compte repasse à l'offre Découverte et vous gardez vos données." },
  { q: "Whaazz prend-il une commission sur mes ventes ?", a: "Non. Si le client paie sur votre numéro Mobile Money, vous recevez tout directement. S'il utilise le lien de paiement, seuls les frais de notre partenaire Genuka Pay sont déduits, environ 3 % + 25 FCFA." },
];

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Tarifs", item: `${SITE_URL}/tarifs` },
    ] },
    { "@type": "SoftwareApplication", name: SITE_NAME, url: SITE_URL, applicationCategory: "BusinessApplication", operatingSystem: "Web",
      offers: PLANS.map((p) => ({ "@type": "Offer", name: p.name, price: p.price, priceCurrency: "XAF", url: `${SITE_URL}/tarifs` })) },
    faqLd(faq),
  ],
};
const h2 = "font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-balance md:text-4xl";

export default function TarifsPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <SiteHeader />
      <main id="contenu">
        <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
          <h1 className="max-w-[16ch] font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] text-balance md:text-6xl">Un prix selon vos clients, pas vos messages</h1>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-soft">Commencez gratuitement. Toutes les offres ont les mêmes fonctions : seuls changent le nombre d&apos;agents et le nombre de clients servis chaque mois.</p>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => {
              const main = p.id === "COMMERCE";
              return (
                <li key={p.id} className={cn("flex flex-col rounded-[24px] p-6", main ? "bg-forest text-paper" : "border border-line bg-white")}>
                  <h2 className="font-display text-xl font-bold">{p.name}</h2>
                  <p className={cn("mt-2 lg:min-h-18", main ? "text-paper/80" : "text-soft")}>{p.pitch}</p>
                  <p className="mt-6 font-display text-4xl font-bold tracking-tight tabular-nums">{formatNumber(p.price)}<span className="ml-1.5 font-sans text-base font-medium tracking-normal">FCFA{p.price > 0 && " / mois"}</span></p>
                  <ul className={cn("my-6 space-y-2 border-t pt-5 font-semibold", main ? "border-paper/25" : "border-line")}>
                    <li>{p.contacts} clients par mois</li>
                    <li>{agentsLabel(p.agents)}</li>
                  </ul>
                  <CtaLink href="/auth/register" tone={main ? "mango" : "line"} className="mt-auto px-4">{p.price ? `Choisir ${p.name}` : "Commencer"}</CtaLink>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-soft">L&apos;inscription est gratuite. Vous choisissez une offre payante quand vous en avez besoin, depuis votre espace.</p>
          <h2 className={cn(h2, "mt-16")}>Payez d&apos;avance, économisez</h2>
          <p className="mt-4 max-w-[56ch] text-lg text-soft">Plus la durée est longue, moins le mois coûte cher.</p>
          <div className="mt-8 overflow-x-auto rounded-[24px] border border-line bg-white" tabIndex={0} role="region" aria-label="Prix selon la durée">
            <table className="w-full min-w-[34rem] text-left tabular-nums">
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="px-5 py-4 font-semibold">Total en FCFA</th>
                  {DURATIONS.map((d) => <th key={d.months} scope="col" className="px-5 py-4 font-semibold">{d.months} mois{d.discount > 0 && <span className="block text-sm text-leaf">{d.discount} % de remise</span>}</th>)}
                </tr>
              </thead>
              <tbody>
                {PLANS.filter((p) => p.price > 0).map((p) => (
                  <tr key={p.id} className="border-b border-line last:border-0">
                    <th scope="row" className="px-5 py-4 font-semibold">{p.name}</th>
                    {DURATIONS.map((d) => <td key={d.months} className="whitespace-nowrap px-5 py-4">{formatNumber(planPrice(p, d))}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-soft">Business pour 12 mois dépasse la limite d&apos;un paiement Mobile Money : écrivez-nous à <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4">{CONTACT_EMAIL}</a>.</p>
        </section>
        <section className="border-y border-line bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:gap-16">
            <h2 className={h2}>Compris dans chaque offre</h2>
            <ul className="divide-y divide-line border-y border-line">{included.map((x) => <li key={x} className="py-4 text-lg">{x}</li>)}</ul>
          </div>
        </section>
        <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.7fr]">
          <h2 className={h2}>Vos questions</h2>
          <Faq items={faq} />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
