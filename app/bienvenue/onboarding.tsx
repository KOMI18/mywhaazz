"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2 } from "lucide-react";
import * as z from "zod";
import { authTitle, Field, FormError, Steps, Submit } from "@/components/auth/fields";
import { WriteHelp } from "@/components/agents/write-help";
import { Pairing } from "@/components/auth/pairing";
import { apiErrorMessage } from "@/lib/api";
import { AgentService } from "@/services/agent.service";
import { useUserAuthStore } from "@/store/userAuthStore";
import { Agent } from "@/types/agent";

const schema = z.object({
  businessName: z.string().trim().min(2, "Entrez le nom de votre entreprise."),
  domain: z.string().trim().min(2, "Indiquez votre domaine."),
  businessGoal: z.string().trim().min(10, "Décrivez en quelques mots ce que l'agent doit faire."),
  paymentInfo: z.string().trim().max(200, "200 caractères maximum."),
});

const defaultGoal = (modules: string[]) => {
  const sells = modules.includes("salling_product");
  const books = modules.includes("booking_management");
  if (sells && books) return "Présenter nos produits et prestations, prendre les commandes et les rendez-vous.";
  return books ? "Présenter nos prestations, proposer les créneaux libres et prendre les rendez-vous." : "Présenter nos produits, répondre sur les prix et prendre les commandes.";
};

function AgentForm({ onCreated }: { onCreated: (a: Agent) => void }) {
  const modules = useUserAuthStore((s) => s.user?.module) ?? [];
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const { register, handleSubmit, formState, getValues, setValue } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { businessName: "", domain: "", businessGoal: defaultGoal(modules), paymentInfo: "" },
  });
  const e = formState.errors;

  const onSubmit = handleSubmit(async (v) => {
    setBusy(true);
    setError(null);
    try {
      onCreated(await AgentService.create({ ...v, name: `Assistant ${v.businessName}` }));
    } catch (err) {
      setError(apiErrorMessage(err, "L'agent n'a pas pu être créé. Réessayez dans un instant."));
      setBusy(false);
    }
  });

  return (
    <>
      <Steps current={3} />
      <h1 className={authTitle}>Votre premier agent</h1>
      <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
        <Field label="Nom de votre entreprise" autoComplete="organization" error={e.businessName?.message} {...register("businessName")} />
        <Field label="Domaine" placeholder="Ex. : prêt-à-porter, salon de coiffure" error={e.domain?.message} {...register("domain")} />
        <Field label="Ce que l'agent doit faire" multiline error={e.businessGoal?.message} {...register("businessGoal")} />
        <WriteHelp theme="light" kind="goal" context={() => ({ ...getValues(), current: getValues("businessGoal") })} onApply={(text) => setValue("businessGoal", text, { shouldValidate: true })} />
        <Field label="Numéro de paiement (facultatif)" placeholder="Ex. : Orange Money 6XX XX XX XX, au nom de…" hint="L'agent le donne à vos clients. Sans numéro, il dit que vous les recontacterez." error={e.paymentInfo?.message} {...register("paymentInfo")} />
        <FormError>{error}</FormError>
        <Submit type="submit" loading={busy}>Créer l&apos;agent</Submit>
      </form>
    </>
  );
}

function Connect({ agent }: { agent: Agent }) {
  const [qr, setQr] = useState<string | null>(null);
  const [byCode, setByCode] = useState(false);
  const [error, setError] = useState(false);
  const [connected, setConnected] = useState(agent.status === "CONNECTED");

  const loadQr = useCallback(async () => {
    try {
      const { base64 } = await AgentService.getQRCode(agent.id);
      setError(!base64);
      if (base64) setQr(base64.startsWith("data:") ? base64 : `data:image/png;base64,${base64}`);
    } catch {
      setError(true);
    }
  }, [agent.id]);

  useEffect(() => {
    if (connected || byCode) return;
    const first = setTimeout(loadQr, 0);
    // WhatsApp fait expirer le code : on le renouvelle
    const renew = setInterval(loadQr, 30_000);
    return () => { clearTimeout(first); clearInterval(renew); };
  }, [byCode, connected, loadQr]);

  useEffect(() => {
    if (connected) return;
    const watch = setInterval(async () => {
      const fresh = await AgentService.getOne(agent.id).catch(() => null);
      if (fresh?.status === "CONNECTED") setConnected(true);
    }, 4_000);
    return () => clearInterval(watch);
  }, [agent.id, connected]);

  if (connected) {
    return (
      <div role="status">
        <span className="grid size-16 place-items-center rounded-2xl bg-forest text-mango"><Check className="size-8" aria-hidden="true" /></span>
        <h1 className={`${authTitle} mt-6`}>WhatsApp est relié</h1>
        <p className="mt-3 text-lg text-soft">Ajoutez maintenant vos produits ou vos créneaux : l&apos;agent s&apos;en sert pour répondre.</p>
        <Link href="/dashboard" className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-xl bg-forest px-6 font-semibold text-paper outline-none hover:bg-leaf focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2">Ouvrir mon espace</Link>
      </div>
    );
  }

  return (
    <>
      <Steps current={4} />
      <h1 className={authTitle}>Reliez votre WhatsApp</h1>
      {byCode ? (
        <div className="mt-6"><Pairing agentId={agent.id} /></div>
      ) : (
        <>
      <ol className="mt-6 list-decimal space-y-2 pl-5 text-soft marker:font-semibold marker:text-ink">
        <li>Ouvrez WhatsApp sur le téléphone qui reçoit vos clients.</li>
        <li>Allez dans Paramètres, puis Appareils connectés.</li>
        <li>Touchez « Connecter un appareil » et visez ce code.</li>
      </ol>
      <div className="mt-6 grid aspect-square w-full max-w-72 place-items-center rounded-3xl border border-line bg-white p-4" aria-busy={!qr && !error}>
        {qr ? (
          // eslint-disable-next-line @next/next/no-img-element -- image générée, en data URI
          <img src={qr} alt="QR code à scanner avec WhatsApp" className="size-full" />
        ) : error ? (
          <p className="text-center text-soft">Le code n&apos;a pas pu être chargé.</p>
        ) : (
          <span role="status"><Loader2 className="size-8 animate-spin text-leaf" /><span className="sr-only">Chargement du code</span></span>
        )}
      </div>
        </>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
        {error && !byCode && <button type="button" onClick={loadQr} className="py-2 font-semibold text-leaf underline underline-offset-4">Réessayer</button>}
        <button type="button" onClick={() => setByCode(!byCode)} className="rounded py-2 font-semibold text-leaf underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-leaf">{byCode ? "Utiliser le QR code" : "Je suis sur ce téléphone : utiliser un code"}</button>
        <Link href="/dashboard" className="py-2 font-semibold text-soft underline underline-offset-4 hover:text-ink">Le faire plus tard</Link>
      </div>
    </>
  );
}

export function Onboarding() {
  const router = useRouter();
  const [agent, setAgent] = useState<Agent | null>(null);
  const [state, setState] = useState<"loading" | "error" | "ready">("loading");

  const load = useCallback(async () => {
    try {
      const agents = await AgentService.getAll();
      const pending = agents.find((a) => a.status !== "CONNECTED");
      if (agents.length > 0 && !pending) return router.replace("/dashboard");
      setAgent(pending ?? null);
      setState("ready");
    } catch {
      setState("error");
    }
  }, [router]);

  useEffect(() => {
    const t = setTimeout(load, 0);
    return () => clearTimeout(t);
  }, [load]);

  if (state === "loading") return <p role="status" className="flex items-center gap-3 text-soft"><Loader2 className="size-5 animate-spin" aria-hidden="true" /> Préparation de votre espace…</p>;
  if (state === "error") {
    return (
      <div className="space-y-5">
        <FormError>Votre espace n&apos;a pas pu être chargé. Vérifiez votre connexion.</FormError>
        <Submit type="button" onClick={() => { setState("loading"); load(); }}>Réessayer</Submit>
      </div>
    );
  }
  return agent ? <Connect agent={agent} /> : <AgentForm onCreated={setAgent} />;
}
