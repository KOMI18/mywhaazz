"use client";

import { useState } from "react";
import { Check, Mic } from "lucide-react";
import { cn } from "@/lib/utils";
import { Wax } from "./wax";

type Message = { from: "client" | "agent"; text: string; kind?: "photo" | "vocal" };
type Scenario = { id: string; label: string; thread: Message[]; slip: { title: string; rows: [string, string][]; total: string; next: string } };

const scenarios: Scenario[] = [
  {
    id: "vente",
    label: "Une commande",
    thread: [
      { from: "client", text: "Bonsoir, la robe wax est encore dispo en M ?" },
      { from: "agent", text: "Bonsoir ! Oui, il en reste 3 en taille M, à 15 000 FCFA. Je vous en réserve une ?" },
      { from: "client", text: "Oui. Awa Ndiaye, livraison à Akwa" },
      { from: "agent", text: "C'est noté, Awa. Commande n° 128 enregistrée. Vous pouvez payer par Mobile Money, puis m'envoyer la capture ici." },
    ],
    slip: {
      title: "Commande n° 128",
      rows: [["Client", "Awa Ndiaye"], ["Article", "Robe wax, taille M"], ["Livraison", "Akwa, Douala"], ["Stock", "Reste 2"]],
      total: "15 000 FCFA",
      next: "Paiement à vérifier par vous",
    },
  },
  {
    id: "photo",
    label: "Une photo",
    thread: [
      { from: "client", kind: "photo", text: "Vous avez ce modèle ?" },
      { from: "agent", text: "Oui, c'est notre pagne Cercles, 6 yards. Il est à 22 000 FCFA et il en reste 8." },
      { from: "client", text: "J'en prends deux, pour Bastos. Paul Essomba" },
      { from: "agent", text: "Parfait, Paul. Commande n° 129 enregistrée : 2 pagnes, 44 000 FCFA." },
    ],
    slip: {
      title: "Commande n° 129",
      rows: [["Client", "Paul Essomba"], ["Article", "Pagne Cercles × 2"], ["Livraison", "Bastos, Yaoundé"], ["Stock", "Reste 6"]],
      total: "44 000 FCFA",
      next: "Paiement à vérifier par vous",
    },
  },
  {
    id: "rdv",
    label: "Un rendez-vous",
    thread: [
      { from: "client", kind: "vocal", text: "« Je voudrais une séance de Pilates mardi »" },
      { from: "agent", text: "Avec plaisir ! Mardi, il reste des places à 10 h et à 16 h. La séance est à 10 000 FCFA." },
      { from: "client", text: "16 h. Mireille Fotso" },
      { from: "agent", text: "C'est noté, Mireille. Votre place est réservée mardi à 16 h. À très vite !" },
    ],
    slip: {
      title: "Réservation",
      rows: [["Client", "Mireille Fotso"], ["Prestation", "Pilates"], ["Créneau", "Mardi, 16 h"], ["Places", "Reste 7"]],
      total: "10 000 FCFA",
      next: "À confirmer par vous",
    },
  },
];

function Bubble({ m, i }: { m: Message; i: number }) {
  const client = m.from === "client";
  return (
    <li style={{ "--i": i } as React.CSSProperties} className={cn("demo-in max-w-[86%] rounded-2xl px-4 py-2.5 text-[15px] leading-snug", client ? "self-start rounded-bl-md bg-white text-ink" : "self-end rounded-br-md bg-mint text-ink")}>
      <span className="sr-only">{client ? "Client : " : "Agent : "}</span>
      {m.kind === "photo" && (
        <span className="mb-2 block h-28 w-44 overflow-hidden rounded-xl bg-mango text-forest">
          <Wax id="wax-photo" className="size-full" />
          <span className="sr-only">Photo d&apos;un pagne. </span>
        </span>
      )}
      {m.kind === "vocal" && (
        <span className="mb-1 flex items-center gap-2 text-leaf">
          <Mic className="size-4" aria-hidden="true" />
          <span aria-hidden="true" className="flex h-5 items-center gap-[3px]">
            {[6, 12, 18, 9, 15, 20, 11, 7, 16, 12, 19, 8, 13, 6].map((h, k) => <span key={k} style={{ height: h }} className="w-[3px] rounded-full bg-leaf/60" />)}
          </span>
          <span className="text-sm">0:04</span>
        </span>
      )}
      {m.text}
    </li>
  );
}

export function Demo() {
  const [id, setId] = useState(scenarios[0].id);
  const s = scenarios.find((x) => x.id === id)!;

  return (
    <div className="relative overflow-hidden rounded-[28px] bg-forest p-4 sm:p-8 lg:p-10">
      <Wax id="wax-demo" className="absolute inset-0 size-full text-paper opacity-[0.07]" />
      <div className="relative">
        <div role="group" aria-label="Exemple à afficher" className="mb-6 flex flex-wrap gap-2">
          {scenarios.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={x.id === id}
              onClick={() => setId(x.id)}
              className={cn("h-11 rounded-full px-5 text-[15px] font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-mango", x.id === id ? "bg-paper text-forest" : "text-paper ring-1 ring-inset ring-paper/40 hover:bg-paper/10")}
            >
              {x.label}
            </button>
          ))}
        </div>

        {/* La clé relance l'animation à chaque changement d'exemple */}
        <div key={s.id} className="grid gap-5 lg:min-h-[400px] lg:grid-cols-[1.35fr_1fr] lg:gap-10">
          <ul aria-label="Conversation WhatsApp" className="flex flex-col justify-end gap-2.5">
            {s.thread.map((m, i) => <Bubble key={i} m={m} i={i * 2} />)}
          </ul>
          <div className="self-end rounded-2xl bg-paper p-6 text-ink">
            <p className="font-display text-2xl font-bold tracking-tight">{s.slip.title}</p>
            <dl className="mt-4 divide-y divide-dashed divide-line border-t border-dashed border-line">
              {s.slip.rows.map(([k, v], i) => (
                <div key={k} style={{ "--i": 3 + i } as React.CSSProperties} className="demo-in flex justify-between gap-4 py-2.5 text-[15px]">
                  <dt className="text-soft">{k}</dt>
                  <dd className="text-right font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <p style={{ "--i": 7 } as React.CSSProperties} className="demo-in mt-3 border-t-2 border-ink pt-4 text-right font-display text-3xl font-bold tracking-tight tabular-nums">{s.slip.total}</p>
            <p style={{ "--i": 8 } as React.CSSProperties} className="demo-in mt-4 flex items-center gap-2 rounded-lg bg-mango/25 px-3 py-2 text-sm font-semibold">
              <Check className="size-4 shrink-0" aria-hidden="true" /> {s.slip.next}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
