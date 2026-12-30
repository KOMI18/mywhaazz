import type { Metadata } from "next";
import { cn } from "@/lib/utils";
import { UseCasePage } from "@/components/site/use-case";

const title = "Prise de rendez-vous et réservation sur WhatsApp";
const description = "Votre agent IA propose vos créneaux libres sur WhatsApp, note le nom du client et bloque la place. Pour salons, studios, cabinets et hébergements.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/reservation-whatsapp" }, openGraph: { title, description, url: "/reservation-whatsapp", images: "/opengraph-image" } };

const days = ["Lun", "Mar", "Mer", "Jeu", "Ven"];
const slots: [string, (number | null)[]][] = [["10 h", [4, 12, null, 0, 6]], ["14 h", [null, 5, 9, 2, null]], ["16 h", [8, 7, 0, null, 3]]];

function Planning() {
  return (
    <figure className="rounded-[28px] bg-forest p-5 text-paper sm:p-8">
      <table className="w-full table-fixed border-separate border-spacing-1.5 text-center text-[15px] tabular-nums">
        <caption className="mb-3 text-left font-display text-xl font-bold">Vos places libres</caption>
        <thead className="text-paper/75"><tr><th><span className="sr-only">Heure</span></th>{days.map((d) => <th key={d} className="pb-1 font-medium">{d}</th>)}</tr></thead>
        <tbody>
          {slots.map(([h, row]) => (
            <tr key={h}>
              <th className="text-left font-medium text-paper/75">{h}</th>
              {row.map((n, i) => (
                <td key={i} className={cn("h-14 rounded-xl font-display text-lg font-bold", n === null ? "" : n === 0 ? "bg-forest-deep text-sm font-medium text-paper/75" : i === 1 && h === "16 h" ? "bg-mango text-forest-deep" : "bg-paper/15")}>
                  {n === null ? <span className="sr-only">Fermé</span> : n === 0 ? "Plein" : n}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="mt-5 text-sm text-paper/75">Exemple. En jaune, le créneau que le client vient de choisir.</figcaption>
    </figure>
  );
}

export default function Page() {
  return (
    <UseCasePage
      path="/reservation-whatsapp"
      name="Réservation sur WhatsApp"
      h1="Vos rendez-vous se prennent tout seuls sur WhatsApp"
      intro="Le client écrit « vous avez une place mardi ? ». Votre agent regarde votre planning, propose les créneaux libres, note son nom et bloque la place."
      visual={<Planning />}
      blocks={[
        { h: "Jamais une place de trop", p: "Chaque créneau a un nombre de places. L'agent vérifie au moment de réserver : quand c'est complet, il le dit et propose un autre horaire." },
        { h: "Vos horaires, vos exceptions", p: "Créneaux qui reviennent chaque semaine, séance unique, jour de fermeture : vous réglez votre planning une fois et l'agent le respecte." },
        { h: "Vous confirmez, vous encaissez", p: "Les réservations arrivent dans votre espace avec le nom, le numéro, l'heure et le tarif. Vous les confirmez, les annulez ou les marquez payées en un geste." },
      ]}
      forWho={{ h: "Pour les activités qui vivent de leur agenda", items: ["Salons de coiffure et instituts", "Studios de sport et de bien-être", "Cabinets et consultants", "Chambres d'hôtes et petits hôtels"] }}
      faq={[
        { q: "Le client doit-il installer une application ?", a: "Non. Il réserve en écrivant sur WhatsApp, avec ses mots ou en vocal." },
        { q: "Puis-je refuser une réservation ?", a: "Oui. Toute réservation arrive « en attente ». Si vous l'annulez, la place redevient libre aussitôt." },
        { q: "L'agent gère-t-il plusieurs prestations ?", a: "Oui. Chaque prestation a son tarif, sa durée, ses créneaux et son nombre de places." },
      ]}
      other={{ href: "/vendre-sur-whatsapp", label: "vendre vos produits sur WhatsApp" }}
    />
  );
}
