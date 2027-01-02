import { cn } from "@/lib/utils";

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

const cases = [
  {
    id: "vendre", visual: <Catalogue />, tone: "",
    h: "Vendez sur WhatsApp sans rester collé au téléphone",
    intro: "Vos clients demandent le prix, la taille, la disponibilité. Votre agent répond tout de suite, avec les vraies informations de votre catalogue, puis enregistre la commande.",
    blocks: [
      { h: "Un client envoie une photo, l'agent retrouve l'article", p: "Beaucoup d'achats commencent par « vous avez ça ? ». L'agent décrit l'image reçue, cherche dans votre catalogue et propose l'article le plus proche avec son prix." },
      { h: "Un article vendu une seule fois", p: "Quand une commande est enregistrée, la quantité est retirée du stock aussitôt. Si deux clients veulent la dernière pièce, un seul l'obtient. Si vous annulez la commande, l'article revient en vente." },
      { h: "Tout est noté pour la livraison", p: "Nom du client, numéro, article, quantité, lieu et montant : chaque commande arrive complète dans votre espace. Vous la passez de « en attente » à « payée », puis « expédiée »." },
    ],
    forWho: ["Boutiques de vêtements et de pagnes", "Cosmétiques et parfums", "Téléphones et accessoires", "Alimentation et commandes à emporter"],
  },
  {
    id: "reserver", visual: <Planning />, tone: "bg-mint",
    h: "Vos rendez-vous se prennent tout seuls sur WhatsApp",
    intro: "Le client écrit « vous avez une place mardi ? ». Votre agent regarde votre planning, propose les créneaux libres, note son nom et bloque la place.",
    blocks: [
      { h: "Jamais une place de trop", p: "Chaque créneau a un nombre de places. L'agent vérifie au moment de réserver : quand c'est complet, il le dit et propose un autre horaire." },
      { h: "Vos horaires, vos exceptions", p: "Créneaux qui reviennent chaque semaine, séance unique, jour de fermeture : vous réglez votre planning une fois et l'agent le respecte." },
      { h: "Vous confirmez, vous encaissez", p: "Les réservations arrivent dans votre espace avec le nom, le numéro, l'heure et le tarif. Vous les confirmez, les annulez ou les marquez payées en un geste." },
    ],
    forWho: ["Salons de coiffure et instituts", "Studios de sport et de bien-être", "Cabinets et consultants", "Chambres d'hôtes et petits hôtels"],
  },
];

/** Espaces insécables autour des guillemets et de la ponctuation double. */
const nbsp = (s: string) => s.replace(/« /g, "«\u00a0").replace(/ ([»?!:;])/g, "\u00a0$1");

/** Les deux métiers, l'un après l'autre sur la page d'accueil. */
export function UseCases() {
  return cases.map((c) => (
    <section key={c.id} id={c.id} className={cn("scroll-mt-16 border-t border-line", c.tone)}>
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14">
          <div>
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-balance md:text-5xl">{c.h}</h2>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-soft">{nbsp(c.intro)}</p>
            <p className="mt-6 max-w-[52ch] font-semibold">{c.forWho.join(", ").toLowerCase().replace(/^./, (l) => l.toUpperCase())}.</p>
          </div>
          {c.visual}
        </div>
        <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {c.blocks.map((b) => (
            <li key={b.h} className="border-t-2 border-ink pt-5">
              <h3 className="font-display text-xl font-bold text-balance">{b.h}</h3>
              <p className="mt-2 leading-relaxed text-soft">{nbsp(b.p)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  ));
}
