import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaLink, Faq, faqLd, SiteFooter, SiteHeader } from "@/components/site/chrome";
import { Demo } from "@/components/site/demo";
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

const faq = [
  { q: "Combien ça coûte ?", a: "L'offre Découverte est gratuite, avec un agent et 20 clients par mois. Les offres payantes commencent à 15 000 FCFA par mois, sans engagement." },
  { q: "Dois-je changer de numéro WhatsApp ?", a: "Non. Vous reliez votre numéro actuel en scannant un QR code, comme avec WhatsApp Web. Vous pouvez aussi utiliser un numéro réservé à votre activité." },
  { q: "L'agent peut-il inventer un prix ou un produit ?", a: "Il a pour consigne de répondre uniquement à partir de votre catalogue et de vos créneaux. Le stock est contrôlé au moment d'enregistrer la commande : si la quantité manque, elle est refusée." },
  { q: "Comment mes clients paient-ils ?", a: "Le client choisit. Avec le lien de paiement, il paie par Orange Money ou MTN MoMo, la commande est confirmée automatiquement et l'argent s'ajoute à votre solde Whaazz, que vous retirez sur votre Mobile Money. Avec votre propre numéro, il envoie la capture du dépôt et c'est vous qui vérifiez." },
  { q: "L'agent comprend-il les vocaux et les photos ?", a: "Oui. Il transcrit les messages vocaux et décrit les photos reçues pour retrouver l'article correspondant dans votre catalogue." },
  { q: "Répond-il dans les groupes ?", a: "Non. L'agent répond uniquement aux conversations privées. Vos groupes ne sont pas concernés." },
  { q: "Puis-je avoir plusieurs agents ?", a: "Oui. Chaque agent a son propre numéro WhatsApp, ses consignes et son numéro de paiement." },
];

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_URL}/#organisation`, name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/icon.svg` },
    { "@type": "WebSite", name: SITE_NAME, url: SITE_URL, inLanguage: "fr", publisher: { "@id": `${SITE_URL}/#organisation` } },
    { "@type": "SoftwareApplication", name: SITE_NAME, url: SITE_URL, applicationCategory: "BusinessApplication", operatingSystem: "Web", inLanguage: "fr", description: "Agent IA WhatsApp qui répond aux clients, enregistre les commandes et prend les rendez-vous." },
    faqLd(faq),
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

        <section className="border-y border-line bg-white">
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

        <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-5xl">Fait pour deux métiers</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Link href="/vendre-sur-whatsapp" className="group flex flex-col justify-between gap-12 rounded-[28px] bg-mango p-8 text-forest-deep outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 md:p-10">
              <div className="space-y-3">
                <h3 className="font-display text-3xl font-bold tracking-tight">Vous vendez des produits</h3>
                <p className="max-w-[40ch] text-lg">Boutique, prêt-à-porter, cosmétiques, électronique : l&apos;agent cherche dans votre catalogue et enregistre la commande.</p>
              </div>
              <span className="inline-flex items-center gap-2 font-semibold group-hover:underline">Vendre sur WhatsApp <ArrowRight className="size-5" aria-hidden="true" /></span>
            </Link>
            <Link href="/reservation-whatsapp" className="group flex flex-col justify-between gap-12 rounded-[28px] bg-mint p-8 text-forest-deep outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 md:p-10">
              <div className="space-y-3">
                <h3 className="font-display text-3xl font-bold tracking-tight">Vous recevez sur rendez-vous</h3>
                <p className="max-w-[40ch] text-lg">Salon, studio, cabinet, hébergement : l&apos;agent propose vos créneaux libres et bloque la place.</p>
              </div>
              <span className="inline-flex items-center gap-2 font-semibold group-hover:underline">Prendre des réservations <ArrowRight className="size-5" aria-hidden="true" /></span>
            </Link>
          </div>
        </section>

        <section id="fonctionnement" className="scroll-mt-16 border-t border-line">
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

        <section id="questions" className="scroll-mt-16 border-t border-line bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.7fr] md:py-28">
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] md:text-5xl">Vos questions</h2>
            <Faq items={faq} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
