"use client";

import Link from "next/link";
import { use, useCallback, useEffect, useState } from "react";
import { ArrowLeft, QrCode } from "lucide-react";
import { toast } from "sonner";
import { ContactRules } from "@/components/agents/contact-rules";
import { WriteHelp } from "@/components/agents/write-help";
import { Pairing } from "@/components/auth/pairing";
import { Busy, button, Empty, field, focusRing, Labeled, Loading, PageHeader, Pill, Section } from "@/components/dashboard/ui";
import { useSocket } from "@/contexts/SocketContext";
import { apiErrorMessage } from "@/lib/api";
import { cn } from "@/lib/utils";
import { AgentService } from "@/services/agent.service";
import { Agent, AgentStatus, agentState } from "@/types/agent";

type Draft = Pick<Agent, "name" | "businessName" | "domain" | "businessGoal" | "systemPrompt" | "paymentInfo" | "replyMode" | "contacts">;
const toDraft = (a: Agent): Draft => ({
  name: a.name, businessName: a.businessName, domain: a.domain, businessGoal: a.businessGoal,
  systemPrompt: a.systemPrompt ?? "", paymentInfo: a.paymentInfo ?? "", replyMode: a.replyMode ?? "ALL", contacts: a.contacts ?? [],
});

function Connection({ agent, onChange }: { agent: Agent; onChange: (a: Agent) => void }) {
  const [qr, setQr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const run = async (action: () => Promise<void>, fallback: string) => {
    setBusy(true);
    try { await action(); } catch (e) { toast.error(apiErrorMessage(e, fallback)); }
    setBusy(false);
  };
  const showQr = () => run(async () => {
    const { base64 } = await AgentService.getQRCode(agent.id);
    if (!base64) { toast.info("WhatsApp est déjà relié ou en cours de connexion."); return; }
    setQr(base64.startsWith("data:image") ? base64 : `data:image/png;base64,${base64}`);
  }, "Impossible d'afficher le QR code. Réessayez dans un instant.");
  const disconnect = () => run(async () => {
    await AgentService.logout(agent.id);
    setQr(null);
    onChange({ ...agent, status: "DISCONNECTED", isActive: false });
    toast.success("WhatsApp est déconnecté.");
  }, "Impossible de déconnecter WhatsApp.");

  if (agent.status === "CONNECTED") {
    return (
      <Section title="Connexion WhatsApp" intro="Votre numéro est relié. L'agent reçoit les messages.">
        <button
          type="button" disabled={busy} className={cn(button.danger, "-ml-4")}
          onClick={() => toast("Déconnecter WhatsApp ?", { description: "L'agent ne répondra plus tant que vous ne le reliez pas à nouveau.", action: { label: "Déconnecter", onClick: disconnect } })}
        >
          {busy && <Busy />} Déconnecter ce numéro
        </button>
      </Section>
    );
  }
  return (
    <Section title="Connexion WhatsApp" intro="Dans WhatsApp, ouvrez Appareils connectés, puis scannez le code.">
      {qr && (
        // eslint-disable-next-line @next/next/no-img-element -- image générée, en base64
        <img src={qr} alt="QR code à scanner avec WhatsApp" className="mx-auto mb-4 aspect-square w-full max-w-72 rounded-xl bg-white p-3" />
      )}
      <button type="button" onClick={showQr} disabled={busy} className={cn(qr ? button.quiet : button.primary, "w-full")}>
        {busy ? <Busy /> : <QrCode className="size-4" aria-hidden="true" />} {qr ? "Actualiser le code" : "Afficher le QR code"}
      </button>
      <details className="mt-3 rounded-xl bg-paper p-4 text-ink">
        <summary className="cursor-pointer font-semibold">Sans QR code : utiliser un code</summary>
        {/* La connexion change de nom : on recharge l'agent pour suivre son statut en direct */}
        <div className="pt-4"><Pairing agentId={agent.id} onCode={() => AgentService.getOne(agent.id).then(onChange).catch(() => {})} /></div>
      </details>
    </Section>
  );
}

export default function AgentPage({ params }: { params: Promise<{ agentId: string }> }) {
  const { agentId } = use(params);
  const { socket } = useSocket();
  const [agent, setAgent] = useState<Agent | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [failed, setFailed] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let current = true;
    AgentService.getOne(agentId)
      .then((a) => { if (current) { setAgent(a); setDraft(toDraft(a)); } })
      .catch(() => { if (current) setFailed(true); });
    return () => { current = false; };
  }, [agentId]);

  const instance = agent?.instanceName;
  useEffect(() => {
    if (!socket || !instance) return;
    socket.emit("join_instance", instance);
    const onStatus = (data: { instance: string; status: AgentStatus }) => {
      if (data.instance !== instance) return;
      setAgent((a) => a && { ...a, status: data.status });
      if (data.status === "CONNECTED") toast.success("WhatsApp est relié.");
    };
    socket.on("status_update", onStatus);
    return () => { socket.off("status_update", onStatus); };
  }, [socket, instance]);

  const set = useCallback((values: Partial<Draft>) => setDraft((d) => d && { ...d, ...values }), []);

  if (failed) return <Empty title="Agent introuvable"><Link href="/dashboard/agents" className="font-semibold text-white underline underline-offset-4">Voir mes agents</Link></Empty>;
  if (!agent || !draft) return <Loading label="Chargement de l'agent" />;

  const dirty = JSON.stringify(draft) !== JSON.stringify(toDraft(agent));
  const state = agentState({ ...agent, replyMode: toDraft(agent).replyMode });
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const saved = await AgentService.update(agentId, draft);
      // La connexion a pu changer pendant l'enregistrement : on garde le statut affiché
      setAgent((a) => ({ ...saved, status: a?.status ?? saved.status }));
      setDraft(toDraft(saved));
      toast.success("Modifications enregistrées.");
    } catch (err) {
      toast.error(apiErrorMessage(err, "Impossible d'enregistrer. Réessayez dans un instant."));
    }
    setSaving(false);
  };
  const text = (key: "name" | "businessName" | "domain") => ({ value: draft[key], required: true, maxLength: 120, className: cn(field, "h-12"), onChange: (e: React.ChangeEvent<HTMLInputElement>) => set({ [key]: e.target.value }) });

  return (
    <div className="space-y-6 pb-24">
      <Link href="/dashboard/agents" className={cn("inline-flex items-center gap-2 rounded text-[15px] text-zinc-400 hover:text-white", focusRing)}><ArrowLeft className="size-4" aria-hidden="true" /> Mes agents</Link>
      <PageHeader title={agent.name} intro={agent.businessName}><Pill tone={state.tone}>{state.label}</Pill></PageHeader>

      <div className="grid gap-6 lg:grid-cols-[1fr_20rem] lg:items-start">
        <div className="lg:col-start-2 lg:row-start-1"><Connection agent={agent} onChange={setAgent} /></div>
        <form id="agent" onSubmit={save} className="min-w-0 space-y-6 lg:col-start-1 lg:row-start-1">
          <Section title="À qui il répond" intro="Les groupes ne sont jamais concernés.">
            <ContactRules mode={draft.replyMode} contacts={draft.contacts} onChange={(replyMode, contacts) => set({ replyMode, contacts })} />
          </Section>
          <Section title="Votre activité" intro="L'agent se présente et répond à partir de ces informations.">
            <div className="grid gap-5 sm:grid-cols-2">
              <Labeled label="Nom de l'agent"><input {...text("name")} /></Labeled>
              <Labeled label="Nom de l'entreprise"><input {...text("businessName")} /></Labeled>
              <div className="sm:col-span-2"><Labeled label="Domaine d'activité"><input {...text("domain")} /></Labeled></div>
              <div className="sm:col-span-2"><Labeled label="Ce que l'agent doit faire"><textarea required rows={3} value={draft.businessGoal} onChange={(e) => set({ businessGoal: e.target.value })} className={cn(field, "py-3")} /></Labeled><WriteHelp kind="goal" context={() => ({ ...draft, current: draft.businessGoal })} onApply={(businessGoal) => set({ businessGoal })} /></div>
            </div>
          </Section>
          <Section title="Consignes" intro="Le ton, les formules à employer, ce qu'il faut éviter. Les prix et le stock viennent de votre catalogue.">
            <Labeled label="Consignes pour l'agent"><textarea rows={9} value={draft.systemPrompt ?? ""} onChange={(e) => set({ systemPrompt: e.target.value })} placeholder="Ex. : Tutoie les clients et propose la livraison à Douala." className={cn(field, "py-3")} /></Labeled>
            <WriteHelp kind="instructions" context={() => ({ ...draft, current: draft.systemPrompt })} onApply={(systemPrompt) => set({ systemPrompt })} />
          </Section>
          <Section title="Paiement">
            <Labeled label="Numéro Mobile Money donné aux clients" hint="Si ce champ est vide, l'agent dit que vous recontacterez le client pour le paiement.">
              <input value={draft.paymentInfo ?? ""} maxLength={200} onChange={(e) => set({ paymentInfo: e.target.value })} placeholder="Ex. : Orange Money 6XX XX XX XX (nom du compte)" className={cn(field, "h-12")} />
            </Labeled>
          </Section>
        </form>
      </div>

      {dirty && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/15 bg-[#0a1511] px-4 py-3 sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-end gap-3">
            <p role="status" className="mr-auto hidden text-zinc-300 sm:block">Modifications non enregistrées</p>
            <button type="button" onClick={() => setDraft(toDraft(agent))} className={button.quiet}>Annuler</button>
            <button type="submit" form="agent" disabled={saving} className={button.primary}>{saving && <Busy />} Enregistrer</button>
          </div>
        </div>
      )}
    </div>
  );
}
