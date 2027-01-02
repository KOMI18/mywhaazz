import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal";
import { CONTACT_EMAIL } from "@/lib/site";

const title = "Mentions légales";
const description = "Éditeur du site, contact, hébergement et conditions des offres de Whaazz, l'agent IA qui répond à vos clients sur WhatsApp.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/mentions-legales" } };

const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export default function MentionsPage() {
  return (
    <LegalPage
      title={title}
      sections={[
        { title: "Éditeur", body: <p>Ce site et le service sont édités par Whaazz. Contact : {mail}.</p> },
        { title: "Hébergement", body: <p>Le site est hébergé par Vercel Inc. (vercel.com). L&apos;API et les données sont hébergées sur un serveur administré par Whaazz.</p> },
        { title: "Offres et paiement", body: <>
          <p>Une offre payante se règle par Mobile Money, via Genuka Pay, et dure le temps payé : 1, 3, 6 ou 12 mois à partir du paiement. Elle n&apos;est pas renouvelée automatiquement.</p>
          <p>À la fin de cette période, sans nouveau paiement, le compte repasse à l&apos;offre Découverte et garde ses données. Pour toute question sur un paiement, écrivez à {mail}.</p>
          <p>Whaazz peut suspendre un compte en cas de fraude, d&apos;abus ou d&apos;usage contraire à la loi. Les agents ne répondent alors plus et l&apos;espace n&apos;est plus accessible. Pour contester, écrivez à {mail}.</p>
        </> },
        { title: "Lien de paiement et retraits", body: <>
          <p>Quand un client paie avec le lien, le paiement est encaissé par Genuka Pay sur le compte de Whaazz, pour le commerçant. La somme, frais de Genuka Pay déduits, s&apos;ajoute au solde du commerçant. Whaazz ne prend pas de commission.</p>
          <p>Le commerçant demande le retrait vers son Mobile Money depuis sa page Solde, après le délai qui y est indiqué. Chaque retrait est validé par Genuka Pay. Le vendeur reste le commerçant : c&apos;est lui qui livre et qui rembourse ses clients.</p>
        </> },
        { title: "Réponses de l'agent", body: <p>Les réponses sont rédigées par une intelligence artificielle à partir des informations du commerçant. Elles peuvent contenir des erreurs : le commerçant reste responsable de ses prix, de ses ventes et de ses rendez-vous.</p> },
        { title: "Marques", body: <p>Whaazz est un service indépendant, sans lien avec WhatsApp ni Meta. Les marques citées appartiennent à leurs propriétaires.</p> },
      ]}
    />
  );
}
