"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Mic, Sparkles, Square } from "lucide-react";
import { apiErrorMessage } from "@/lib/api";
import { cn } from "@/lib/utils";
import { AgentService } from "@/services/agent.service";

const MAX_SECONDS = 120;
const themes = {
  dark: {
    ring: "focus-visible:ring-[#f5b52e]", link: "text-[#f5b52e]", box: "bg-white/5 text-white", soft: "text-zinc-400", error: "text-[#ffb4a9]",
    input: "border-white/15 bg-[#0a1511] text-white placeholder:text-zinc-500", main: "bg-[#f5b52e] text-[#072a20] hover:bg-[#ffc84f]", quiet: "bg-white/10 text-white hover:bg-white/15",
  },
  light: {
    ring: "focus-visible:ring-leaf", link: "text-leaf", box: "border border-line bg-white text-ink", soft: "text-soft", error: "text-[#8c1d18]",
    input: "border-ink/25 bg-white text-ink placeholder:text-soft/70", main: "bg-forest text-paper hover:bg-leaf", quiet: "bg-ink/5 text-ink hover:bg-ink/10",
  },
};

const kinds = {
  goal: { rows: 4, open: "M'aider à rédiger", example: "Ex. : je vends des livres, il doit donner les prix et prendre les commandes" },
  instructions: { rows: 9, open: "M'aider à rédiger", example: "Ex. : il doit être poli, demander le quartier, et ne jamais faire de remise" },
  product: { rows: 5, open: "Décrire à la voix", example: "Ex. : robe longue en pagne, bleu et jaune, tailles M à XL, manches courtes" },
};

type Props = {
  kind: keyof typeof kinds;
  /** Lu au moment de la demande, pour compléter le texte déjà saisi. */
  context: () => { current?: string | null; businessName?: string; domain?: string; product?: string };
  onApply: (text: string) => void;
  theme?: keyof typeof themes;
};

/** Le commerçant explique avec ses mots, par écrit ou à la voix ; l'IA propose un texte à relire. */
export function WriteHelp({ kind, context, onApply, theme = "dark" }: Props) {
  const t = themes[theme];
  const [open, setOpen] = useState(false);
  const [request, setRequest] = useState("");
  const [seconds, setSeconds] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [proposal, setProposal] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const mounted = useRef(true);
  const recording = seconds !== null;

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      recorder.current?.stream.getTracks().forEach((track) => track.stop());
    };
  }, []);

  useEffect(() => {
    if (!recording) return;
    const timer = setInterval(() => setSeconds((s) => (s === null ? s : s + 1)), 1000);
    const limit = setTimeout(() => recorder.current?.stop(), MAX_SECONDS * 1000);
    return () => { clearInterval(timer); clearTimeout(limit); };
  }, [recording]);

  const send = async (audio?: Blob) => {
    setBusy(true);
    setError(null);
    try {
      const { current, businessName, domain, product } = context();
      const { text } = await AgentService.helpWrite({ kind, request, audio, current, businessName, domain, product });
      if (mounted.current) setProposal(text);
    } catch (e) {
      if (mounted.current) setError(apiErrorMessage(e, "La demande n'est pas partie. Vérifiez votre connexion."));
    }
    if (mounted.current) setBusy(false);
  };

  const record = async () => {
    setError(null);
    setBusy(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mounted.current) return stream.getTracks().forEach((track) => track.stop());
      const chunks: Blob[] = [];
      const rec = new MediaRecorder(stream, { audioBitsPerSecond: 32_000 });
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        if (!mounted.current) return;
        setSeconds(null);
        send(new Blob(chunks, { type: rec.mimeType }));
      };
      recorder.current = rec;
      rec.start();
      setSeconds(0);
    } catch {
      setError("Le micro n'est pas accessible. Autorisez-le dans votre navigateur, ou écrivez votre demande.");
    }
    setBusy(false);
  };

  const close = () => { setOpen(false); setProposal(null); setRequest(""); setError(null); };
  const btn = cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-[15px] font-semibold outline-none focus-visible:ring-2 disabled:opacity-60", t.ring);

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={cn("mt-1 inline-flex min-h-11 items-center gap-2 rounded text-[15px] font-semibold outline-none focus-visible:ring-2", t.ring, t.link)}>
        {kind === "product" ? <Mic className="size-4" aria-hidden="true" /> : <Sparkles className="size-4" aria-hidden="true" />} {kinds[kind].open}
      </button>
    );
  }

  const input = cn("w-full rounded-xl border px-3.5 py-3 text-base outline-none focus-visible:ring-2", t.ring, t.input);
  return (
    <div role="group" aria-label="Aide à la rédaction" className={cn("mt-3 space-y-3 rounded-xl p-4", t.box)}>
      {proposal !== null ? (
        <>
          <label className="block">
            <span className="mb-1.5 block font-semibold">Proposition, à relire et corriger</span>
            <textarea autoFocus rows={kinds[kind].rows} value={proposal} onChange={(e) => setProposal(e.target.value)} className={input} />
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={!proposal.trim()} onClick={() => { onApply(proposal.trim()); close(); }} className={cn(btn, t.main)}>Utiliser ce texte</button>
            <button type="button" onClick={() => setProposal(null)} className={cn(btn, t.quiet)}>Refaire</button>
            <button type="button" onClick={close} className={cn(btn, t.quiet)}>Annuler</button>
          </div>
        </>
      ) : (
        <>
          <label className="block">
            <span className="block font-semibold">Expliquez avec vos mots</span>
            <span className={cn("mb-2 block text-[15px]", t.soft)}>Écrivez, ou parlez jusqu&apos;à 2 minutes. Votre texte actuel sera complété.</span>
            <textarea
              autoFocus rows={3} maxLength={3000} value={request} disabled={busy || recording} onChange={(e) => setRequest(e.target.value)} className={input}
              placeholder={kinds[kind].example}
            />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            {recording ? (
              <button type="button" onClick={() => recorder.current?.stop()} className={cn(btn, "bg-[#c0392b] text-white hover:bg-[#a93226]")}>
                <Square className="size-4 fill-current" aria-hidden="true" /> Terminer
                <span className="tabular-nums" aria-hidden="true">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</span>
              </button>
            ) : (
              <>
                <button type="button" disabled={busy || !request.trim()} onClick={() => send()} className={cn(btn, t.main)}>Rédiger</button>
                <button type="button" disabled={busy} onClick={record} className={cn(btn, t.quiet)}><Mic className="size-4" aria-hidden="true" /> Parler</button>
                <button type="button" disabled={busy} onClick={close} className={cn(btn, t.quiet)}>Annuler</button>
              </>
            )}
          </div>
          <p role="status" className={cn("flex items-center gap-2 text-[15px]", !busy && !recording && "sr-only", t.soft)}>
            {recording ? "Enregistrement en cours. Parlez normalement." : busy ? <><Loader2 className="size-4 animate-spin" aria-hidden="true" /> Un instant…</> : ""}
          </p>
        </>
      )}
      {error && <p ref={(node) => node?.scrollIntoView({ block: "nearest" })} role="alert" className={cn("text-[15px] font-medium", t.error)}>{error}</p>}
    </div>
  );
}
