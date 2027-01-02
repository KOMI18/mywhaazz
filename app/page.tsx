import type { Metadata } from "next";
import { CtaLink, Faq, faqLd, SiteFooter, SiteHeader } from "@/components/site/chrome";
import { Demo } from "@/components/site/demo";
import { PlanCards } from "@/components/site/plan-cards";
import { UseCases } from "@/components/site/use-cases";
import { PLANS } from "@/lib/plans";
import { jsonLd, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const agentDoes = [
  "Répondre aux messages, aux photos et aux vocaux",
  "Donner vos prix et votre stock réels",
  "Demander le nom, la quantité et le lieu de livraison",
  "Enregistrer la commande ou le rendez-vous",
  "Donner un lien de paiement ou votre numéro Mobile Money",
];
const youKeep = [
  "Votre catalogue, vos prix et vos horaires",
  "Le ton et les consignes de l'agent",
  "La vérification de chaque paiement",
  "La livraison et l'accueil de vos clients",
];

const steps = [
  { t: "Décrivez votre activité", d: "Le nom de votre entreprise, ce que vous proposez et ce que l'agent doit faire pour vous." },
  { t: "Scannez le QR code", d: "Depuis WhatsApp, comme pour ouvrir WhatsApp Web. Vous gardez votre numéro actuel." },
  { t: "Ajoutez vos produits ou vos créneaux", d: "L'agent s'appuie dessus pour répondre. Commandes et rendez-vous arrivent dans votre espace." },
];

const questions = [
  { title: "L'agent", items: [
    { q: "Dois-je changer de numéro WhatsApp ?", a: "Non. Vous reliez votre numéro actuel en scannant un QR code, comme avec WhatsApp Web. Vous pouvez aussi utiliser un numéro réservé à votre activité." },
    { q: "L'agent peut-il inventer un prix ou un produit ?", a: "Il a pour consigne de répondre uniquement à partir de votre catalogue et de vos créneaux. Le stock est contrôlé au moment d'enregistrer la commande : si la quantité manque, elle est refusée." },
    { q: "L'agent comprend-il les vocaux et les photos ?", a: "Oui. Il transcrit les messages vocaux et décrit les photos reçues pour retrouver l'article correspondant dans votre catalogue." },
    { q: "Répond-il dans les groupes ?", a: "Non. L'agent répond uniquement aux conversations privées. Vos groupes ne sont pas concernés." },
    { q: "Puis-je avoir plusieurs agents ?", a: "Oui. Chaque agent a son propre numéro WhatsApp, ses consignes et son numéro de paiement." },
  ] },
  { title: "Ventes et rendez-vous", items: [
    { q: "Faut-il un site internet pour vendre ?", a: "Non. Vous ajoutez vos produits dans Whaazz avec un prix, une quantité et une photo. Vos clients continuent de vous écrire sur WhatsApp comme d'habitude." },
    { q: "Comment mes clients paient-ils ?", a: "Le client choisit. Avec le lien de paiement, il paie par Orange Money ou MTN MoMo, la commande est confirmée automatiquement et l'argent s'ajoute à votre solde Whaazz, que vous retirez sur votre Mobile Money. Avec votre propre numéro, il envoie la capture du dépôt et c'est vous qui vérifiez." },
    { q: "Que se passe-t-il si un article est épuisé ?", a: "La commande est refusée et l'agent prévient le client de la quantité restante." },
    { q: "Le client doit-il installer une application ?", a: "Non. Il réserve en écrivant sur WhatsApp, avec ses mots ou en vocal." },
    { q: "Puis-je refuser une réservation ?", a: "Oui. Toute réservation arrive « en attente ». Si vous l'annulez, la place redevient libre aussitôt." },
    { q: "L'agent gère-t-il plusieurs prestations ?", a: "Oui. Chaque prestation a son tarif, sa durée, ses créneaux et son nombre de places." },
  ] },
  { title: "Prix", items: [
    { q: "Combien ça coûte ?", a: "L'offre Découverte est gratuite, avec un agent et 20 clients par mois. Les offres payantes commencent à 15 000 FCFA par mois, sans engagement." },
    { q: "Comment sont comptés les clients ?", a: "Une personne qui écrit à vos agents compte une seule fois dans le mois, quel que soit le nombre de messages échangés. Le compteur repart à zéro le premier du mois." },
    { q: "Que se passe-t-il si j'atteins la limite ?", a: "L'agent continue de répondre aux clients déjà servis ce mois-ci. Il ne répond pas aux nouveaux : leurs messages restent dans votre WhatsApp et vous pouvez leur répondre vous-même, ou passer à l'offre supérieure." },
    { q: "Comment changer d'offre ?", a: "Dans votre espace, ouvrez Paramètres, choisissez une offre et payez avec MTN Mobile Money ou Orange Money. Elle est activée dès que le paiement est validé sur votre téléphone." },
    { q: "Et si je change d'offre avant la fin ?", a: "Vous ne perdez rien : la valeur du temps qui reste est convertie en jours sur votre nouvelle offre, en plus de la durée que vous payez." },
    { q: "Suis-je engagé ?", a: "Non. Une offre se paie d'avance pour 1, 3, 6 ou 12 mois et n'est pas renouvelée automatiquement. Si vous ne la renouvelez pas, votre compte repasse à l'offre Découverte et vous gardez vos données." },
    { q: "Whaazz prend-il une commission sur mes ventes ?", a: "Non. Si le client paie sur votre numéro Mobile Money, vous recevez tout directement. S'il utilise le lien de paiement, seuls les frais de notre partenaire Genuka Pay sont déduits, environ 3 % + 25 FCFA." },
  ] },
];

const included = [
  "Réponses aux messages, aux photos et aux vocaux",
  "Catalogue, stock et commandes",
  "Prestations, créneaux et rendez-vous",
  "Lien de paiement et numéro Mobile Money donnés aux clients",
  "Choix des contacts à qui l'agent répond",
  "Tableau de bord sur téléphone et ordinateur",
];

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_URL}/#organisation`, name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/icon.svg` },
    { "@type": "WebSite", name: SITE_NAME, url: SITE_URL, inLanguage: "fr", publisher: { "@id": `${SITE_URL}/#organisation` } },
    { "@type": "SoftwareApplication", name: SITE_NAME, url: SITE_URL, applicationCategory: "BusinessApplication", operatingSystem: "Web", inLanguage: "fr", description: "Agent IA WhatsApp qui répond aux clients, enregistre les commandes et prend les rendez-vous.",
      offers: PLANS.map((p) => ({ "@type": "Offer", name: p.name, price: p.price, priceCurrency: "XAF", url: `${SITE_URL}/#tarifs` })) },
    faqLd(questions.flatMap((g) => g.items)),
  ],
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <SiteHeader />
      <main id="contenu">
        <section className="mx-auto max-w-6xl px-5 pb-20 pt-14 md:pt-20">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-14">
            <h1 className="font-display text-[2.75rem] font-bold leading-none tracking-[-0.035em] text-balance sm:text-6xl lg:text-[5.25rem]">
              L&apos;agent IA qui vend pour vous sur WhatsApp
            </h1>
            <div className="space-y-6 lg:pb-2">
              <p className="text-lg leading-relaxed text-soft">
                Il répond à vos clients, vérifie votre stock, prend la commande ou le rendez-vous. Même à 23 h, même pendant que vous livrez.
              </p>
              <CtaLink href="/auth/register" className="w-full sm:w-auto">Créer mon agent</CtaLink>
            </div>
          </div>
          <div className="mt-12 md:mt-16">
            <Demo />
            <p className="mt-3 text-sm text-soft">Conversations d&apos;exemple. Le bon rempli est ce que vous recevez dans votre espace.</p>
          </div>
        </section>

        <section className="border-t border-line bg-white">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-balance md:text-5xl">
              Il tient la conversation.<br />Vous tenez le commerce.
            </h2>
            <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
              {[{ t: "L'agent s'occupe de", l: agentDoes }, { t: "Vous gardez la main sur", l: youKeep }].map((c) => (
                <div key={c.t}>
                  <h3 className="border-b-2 border-ink pb-3 font-display text-xl font-bold">{c.t}</h3>
                  <ul className="divide-y divide-line">
                    {c.l.map((x) => <li key={x} className="py-4 text-lg text-soft">{x}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <UseCases />

        <section id="fonctionnement" className="scroll-mt-16 border-t border-line bg-white">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-5xl">En service en trois étapes</h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
              {steps.map((s, i) => (
                <li key={s.t} className="border-t-2 border-ink pt-5">
                  <span aria-hidden="true" className="font-display text-5xl font-bold tracking-tight text-leaf">{i + 1}</span>
                  <h3 className="mt-4 font-display text-xl font-bold">{s.t}</h3>
                  <p className="mt-2 leading-relaxed text-soft">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="tarifs" className="scroll-mt-16 border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <h2 className="max-w-[18ch] font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-balance md:text-5xl">Un prix selon vos clients, pas vos messages</h2>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-soft">Commencez gratuitement. Toutes les offres ont les mêmes fonctions : seuls changent le nombre d&apos;agents et le nombre de clients servis chaque mois.</p>
            <PlanCards />
            <h3 className="mt-14 font-display text-xl font-bold">Compris dans chaque offre</h3>
            <ul className="mt-4 grid gap-x-8 border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-3">{included.map((x) => <li key={x} className="border-b border-line py-4">{x}</li>)}</ul>
          </div>
        </section>

        <section id="questions" className="scroll-mt-16 border-t border-line bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.7fr] md:py-28">
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-5xl">Vos questions</h2>
            <div className="space-y-12">
              {questions.map((g) => (
                <div key={g.title}>
                  <h3 className="mb-4 font-display text-xl font-bold">{g.title}</h3>
                  <Faq items={g.items} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
