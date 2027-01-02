import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal";
import { CONTACT_EMAIL } from "@/lib/site";

const title = "Confidentialité";
const description = "Les données que Whaazz enregistre, pourquoi, avec quels prestataires elles sont traitées, et comment demander leur suppression.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/confidentialite" } };

const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export default function ConfidentialitePage() {
  return (
    <LegalPage
      title={title}
      sections={[
        { title: "Données des commerçants", body: <ul>
          <li>Nom, adresse email et mot de passe chiffré, pour ouvrir votre compte.</li>
          <li>Date d&apos;inscription, jours de visite de votre espace, agents, offre, nombre de clients servis, commandes et rendez-vous, pour suivre le service et vous aider. L&apos;équipe Whaazz peut les consulter.</li>
          <li>Informations de votre entreprise, produits et prestations, pour que l&apos;agent réponde.</li>
          <li>Connexion de votre numéro WhatsApp, pour recevoir et envoyer les messages.</li>
          <li>Numéro qui paie, montant et date, pour suivre vos paiements. Pour un retrait : le numéro qui reçoit et le nom de son titulaire. Votre code secret Mobile Money n&apos;est jamais demandé ni connu de Whaazz.</li>
        </ul> },
        { title: "Données de leurs clients", body: <>
          <p>Quand une personne écrit à un commerçant qui utilise Whaazz, le service traite son numéro, ses messages, ses photos et ses vocaux pour lui répondre. Il enregistre ses échanges avec l&apos;agent, ses commandes et ses rendez-vous.</p>
          <p>Ces données servent au commerçant concerné. Whaazz ne les vend pas.</p>
          <p>L&apos;équipe Whaazz peut consulter les noms, numéros, lieux de livraison, commandes et rendez-vous, pour aider le commerçant, vérifier les paiements et prévenir les abus.</p>
        </> },
        { title: "Prestataires", body: <>
          <p>Certaines données passent par des prestataires, uniquement pour faire fonctionner le service :</p>
          <ul>
            <li>Google (Gemini), pour comprendre les messages, les photos et les vocaux, rédiger les réponses et aider les commerçants à écrire leurs consignes et leurs descriptions de produits ;</li>
            <li>Genuka Pay, pour les paiements Mobile Money des commerçants et de leurs clients, et pour les retraits ;</li>
            <li>Cloudflare et Vercel, pour l&apos;hébergement du site et des photos ;</li>
            <li>Resend, pour l&apos;envoi des emails.</li>
          </ul>
        </> },
        { title: "Cookies", body: <p>Whaazz utilise un seul cookie, qui garde votre session ouverte pendant 7 jours. Il n&apos;y a ni publicité ni mesure d&apos;audience.</p> },
        { title: "Vos droits", body: <p>Vous pouvez demander à consulter, corriger ou supprimer vos données en écrivant à {mail}. Si vous êtes client d&apos;un commerçant, vous pouvez aussi vous adresser à lui.</p> },
      ]}
    />
  );
}
