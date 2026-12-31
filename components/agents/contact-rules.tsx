"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { button, Choices, field, focusRing, Labeled } from "@/components/dashboard/ui";
import { cn } from "@/lib/utils";
import { ReplyMode } from "@/types/agent";

const modes: { value: ReplyMode; label: string; detail: string }[] = [
  { value: "ALL", label: "Tout le monde", detail: "Chaque personne qui vous écrit." },
  { value: "ONLY", label: "Certains contacts", detail: "Seulement les numéros de votre liste." },
  { value: "EXCEPT", label: "Tous, sauf certains", detail: "Pour garder famille, amis ou fournisseurs." },
  { value: "PAUSED", label: "Personne", detail: "L'agent est en pause, WhatsApp reste relié." },
];

/** Numéros valides trouvés dans un texte, un par ligne ou séparés par des virgules. */
export function parseNumbers(text: string) {
  const parts = text.split(/[\n,;]+/).map((p) => p.trim()).filter(Boolean);
  const clean = parts.map((p) => p.replace(/\D/g, "").replace(/^00/, ""));
  return { numbers: clean.filter((n) => n.length >= 8 && n.length <= 15), invalid: parts.filter((_, i) => clean[i].length < 8 || clean[i].length > 15) };
}

export function ContactRules({ mode, contacts, onChange }: { mode: ReplyMode; contacts: string[]; onChange: (mode: ReplyMode, contacts: string[]) => void }) {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const add = () => {
    const { numbers, invalid } = parseNumbers(draft);
    if (numbers.length) onChange(mode, [...new Set([...contacts, ...numbers])]);
    setDraft(invalid.join(", "));
    setError(invalid.length ? "Un numéro contient 8 à 15 chiffres." : null);
  };

  return (
    <div className="space-y-5">
      <Choices legend="À qui l'agent répond" name="reply-mode" options={modes} value={[mode]} onChange={([m]) => onChange(m, contacts)} />
      {(mode === "ONLY" || mode === "EXCEPT") && (
        <div className="border-t border-white/10 pt-5">
          <Labeled label={mode === "ONLY" ? "Numéros à qui répondre" : "Numéros à laisser de côté"} hint="Vous pouvez en coller plusieurs, séparés par des virgules.">
            <input
              value={draft} inputMode="tel" placeholder="Ex. : 237 6XX XX XX XX" aria-invalid={!!error} className={cn(field, "h-12")}
              onChange={(e) => { setDraft(e.target.value); setError(null); }}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }}
            />
          </Labeled>
          {error && <p role="alert" className="mt-2 text-[15px] text-[#ffb4a9]">{error}</p>}
          <button type="button" onClick={add} disabled={!draft.trim()} className={cn(button.quiet, "mt-3")}>Ajouter à la liste</button>
          {contacts.length > 0 ? (
            <ul className="mt-5 flex flex-wrap gap-2">
              {contacts.map((c) => (
                <li key={c} className="flex items-center rounded-full bg-white/10 pl-4 tabular-nums text-white">
                  {c}
                  <button type="button" aria-label={`Retirer ${c}`} onClick={() => onChange(mode, contacts.filter((x) => x !== c))} className={cn("grid size-10 place-items-center rounded-full text-zinc-400 hover:text-white", focusRing)}><X className="size-4" aria-hidden="true" /></button>
                </li>
              ))}
            </ul>
          ) : <p className="mt-5 text-zinc-400">{mode === "ONLY" ? "Ajoutez au moins un numéro pour que l'agent réponde." : "Liste vide : l'agent répond à tout le monde."}</p>}
        </div>
      )}
    </div>
  );
}
