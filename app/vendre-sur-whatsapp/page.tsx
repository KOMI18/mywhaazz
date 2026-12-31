import type { Metadata } from "next";
import { UseCasePage } from "@/components/site/use-case";

const title = "Vendre sur WhatsApp avec un agent IA";
const description = "Votre agent IA répond aux clients sur WhatsApp, reconnaît vos articles en photo, vérifie le stock et enregistre les commandes avec le lieu de livraison.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/vendre-sur-whatsapp" }, openGraph: { title, description, url: "/vendre-sur-whatsapp", images: "/opengraph-image" } };

const stock = [["Robe wax, taille M", "15 000", 3], ["Pagne Cercles, 6 yards", "22 000", 8], ["Sac en raphia", "9 500", 12], ["Sandales cuir, 38", "12 000", 0]] as const;

function Catalogue() {
  return (
    <figure className="rounded-[28px] bg-forest p-5 text-paper sm:p-8">
      <table className="w-full text-left text-[15px]">
        <caption className="mb-4 text-left font-display text-xl font-bold">Votre catalogue</caption>
        <thead className="text-paper/75">
          <tr><th className="pb-3 font-medium">Article</th><th className="pb-3 text-right font-medium">FCFA</th><th className="pb-3 text-right font-medium">Stock</th></tr>
        </thead>
        <tbody className="divide-y divide-paper/20 border-t border-paper/20 tabular-nums">
          {stock.map(([n, p, s]) => (
            <tr key={n}><td className="py-3.5 pr-3 font-semibold">{n}</td><td className="py-3.5 text-right text-mango">{p}</td><td className="py-3.5 pl-3 text-right">{s || "Épuisé"}</td></tr>
          ))}
        </tbody>
      </table>
      <figcaption className="mt-5 text-sm text-paper/75">Exemple. L&apos;agent lit ces lignes avant chaque réponse.</figcaption>
    </figure>
  );
}

export default function Page() {
  return (
    <UseCasePage
      path="/vendre-sur-whatsapp"
      name="Vendre sur WhatsApp"
      h1="Vendez sur WhatsApp sans rester collé au téléphone"
      intro="Vos clients demandent le prix, la taille, la disponibilité. Votre agent répond tout de suite, avec les vraies informations de votre catalogue, puis enregistre la commande."
      visual={<Catalogue />}
      blocks={[
        { h: "Un client envoie une photo, l'agent retrouve l'article", p: "Beaucoup d'achats commencent par « vous avez ça ? ». L'agent décrit l'image reçue, cherche dans votre catalogue et propose l'article le plus proche avec son prix." },
        { h: "Un article vendu une seule fois", p: "Quand une commande est enregistrée, la quantité est retirée du stock aussitôt. Si deux clients veulent la dernière pièce, un seul l'obtient. Si vous annulez la commande, l'article revient en vente." },
        { h: "Tout est noté pour la livraison", p: "Nom du client, numéro, article, quantité, lieu et montant : chaque commande arrive complète dans votre espace. Vous la passez de « en attente » à « payée », puis « expédiée »." },
      ]}
      forWho={{ h: "Pour les commerces qui vendent déjà par message", items: ["Boutiques de vêtements et de pagnes", "Cosmétiques et parfums", "Téléphones et accessoires", "Alimentation et commandes à emporter"] }}
      faq={[
        { q: "Faut-il un site internet pour vendre ?", a: "Non. Vous ajoutez vos produits dans Whaazz avec un prix, une quantité et une photo. Vos clients continuent de vous écrire sur WhatsApp comme d'habitude." },
        { q: "L'agent encaisse-t-il l'argent ?", a: "Oui, si le client utilise le lien de paiement : la commande est confirmée automatiquement et l'argent s'ajoute à votre solde Whaazz, que vous retirez sur votre Mobile Money. Le client peut aussi payer directement sur votre numéro et envoyer la capture du dépôt, que vous vérifiez." },
        { q: "Que se passe-t-il si un article est épuisé ?", a: "La commande est refusée et l'agent prévient le client de la quantité restante." },
      ]}
      other={{ href: "/reservation-whatsapp", label: "prendre des réservations sur WhatsApp" }}
    />
  );
}
