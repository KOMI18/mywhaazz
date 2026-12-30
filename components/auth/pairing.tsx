"use client";

import { useEffect, useState } from "react";
import { Field, FormError, Submit } from "./fields";
import { apiErrorMessage } from "@/lib/api";
import { AgentService } from "@/services/agent.service";

/** Connexion par code, pour relier le téléphone sur lequel on est déjà. */
export function Pairing({ agentId, onCode }: { agentId: string; onCode?: () => void }) {
  const [number, setNumber] = useState("");
  const [state, setState] = useState<"form" | "code" | "expired">("form");
  const [code, setCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const request = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const { pairingCode } = await AgentService.pair(agentId, number);
      setCode(pairingCode);
      setState("code");
      onCode?.();
    } catch (err) {
      setError(apiErrorMessage(err, "WhatsApp n'a pas donné de code. Réessayez dans un instant."));
      setState("form");
    }
    setBusy(false);
  };

  // WhatsApp renouvelle le code régulièrement : on affiche toujours le dernier
  useEffect(() => {
    if (state !== "code") return;
    const started = Date.now();
    const timer = setInterval(async () => {
      const fresh = await AgentService.getQRCode(agentId).catch(() => null);
      if (fresh?.pairingCode) setCode(fresh.pairingCode);
      else if (fresh?.base64 || Date.now() - started > 30_000) setState("expired");
    }, 5_000);
    return () => clearInterval(timer);
  }, [agentId, state]);

  if (state === "form") {
    return (
      <form onSubmit={request} className="space-y-4">
        <Field label="Numéro WhatsApp à relier" type="tel" inputMode="tel" autoComplete="tel" placeholder="Ex. : 237 6XX XX XX XX" hint="Avec l'indicatif du pays" required value={number} onChange={(e) => setNumber(e.target.value)} />
        <FormError>{error}</FormError>
        <Submit type="submit" loading={busy}>Recevoir le code</Submit>
      </form>
    );
  }
  if (state === "expired") {
    return (
      <div className="space-y-4">
        <p role="status">Le code a expiré.</p>
        <Submit type="button" loading={busy} onClick={() => request()}>Demander un nouveau code</Submit>
      </div>
    );
  }
  return (
    <div>
      <p role="status" className="rounded-2xl bg-forest px-4 py-6 text-center font-display text-4xl font-bold tracking-[0.12em] text-mango">
        {code ? `${code.slice(0, 4)}-${code.slice(4)}` : <span className="text-lg tracking-normal text-paper">Le code arrive…</span>}
      </p>
      <ol className="mt-5 list-decimal space-y-2 pl-5 marker:font-semibold">
        <li>Touchez la notification WhatsApp, ou allez dans Paramètres, Appareils connectés, Connecter un appareil.</li>
        <li>Choisissez « Se connecter avec un numéro de téléphone ».</li>
        <li>Tapez ce code, puis revenez ici.</li>
      </ol>
    </div>
  );
}
