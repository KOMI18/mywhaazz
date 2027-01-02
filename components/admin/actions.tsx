"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Busy, button, field, Labeled, Section } from "@/components/dashboard/ui";
import { apiErrorMessage } from "@/lib/api";
import { planById, PlanId, PLANS } from "@/lib/plans";
import { cn } from "@/lib/utils";
import { AdminService, AdminUser } from "@/services/admin.service";

type Panel = "plan" | "suspend" | null;
const DURATIONS = [
  { value: "1", label: "1 mois" }, { value: "3", label: "3 mois" }, { value: "6", label: "6 mois" }, { value: "12", label: "12 mois" }, { value: "", label: "Sans échéance" },
];

/** Actions de l'administration sur un compte. Chacune est notée dans l'activité du commerçant. */
export function Actions({ user, onChanged }: { user: AdminUser; onChanged: () => void }) {
  const [open, setOpen] = useState<Panel>(null);
  const [busy, setBusy] = useState(false);
  const [reason, setReason] = useState("");
  const [plan, setPlan] = useState<PlanId>(user.plan === "DECOUVERTE" ? "COMMERCE" : user.plan);
  const [months, setMonths] = useState("1");
  const [note, setNote] = useState(user.adminNote ?? "");

  const run = async (action: () => Promise<void>, done: string) => {
    setBusy(true);
    try {
      await action();
      toast.success(done);
      setOpen(null);
      setReason("");
      onChanged();
    } catch (e) {
      toast.error(apiErrorMessage(e, "L'action n'a pas abouti. Réessayez dans un instant."));
    }
    setBusy(false);
  };
  const submit = (action: () => Promise<void>, done: string) => (e: React.FormEvent) => { e.preventDefault(); run(action, done); };
  const sameTerm = plan === user.plan && user.planUntil && months;

  return (
    <Section title="Actions">
      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={busy} aria-expanded={open === "plan"} onClick={() => setOpen(open === "plan" ? null : "plan")} className={button.quiet}>Changer ou prolonger l&apos;offre</button>
        <button
          type="button" disabled={busy} className={button.quiet}
          onClick={() => toast(`Envoyer un lien à ${user.email} ?`, { description: "Le commerçant pourra choisir un nouveau mot de passe.", action: { label: "Envoyer", onClick: () => run(() => AdminService.sendPasswordLink(user.id), "Lien envoyé.") } })}
        >
          Envoyer un lien de mot de passe
        </button>
        {user.suspendedAt
          ? <button type="button" disabled={busy} onClick={() => run(() => AdminService.suspend(user.id, false), "Compte réactivé.")} className={button.primary}>{busy && <Busy />} Réactiver le compte</button>
          : !user.isAdmin && <button type="button" disabled={busy} aria-expanded={open === "suspend"} onClick={() => setOpen(open === "suspend" ? null : "suspend")} className={button.danger}>Suspendre le compte</button>}
      </div>

      {open === "plan" && (
        <form onSubmit={submit(() => AdminService.setPlan(user.id, plan, months ? Number(months) : null), `Offre ${planById(plan).name} enregistrée.`)} className="mt-5 rounded-xl bg-white/5 p-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Labeled label="Offre">
              <select value={plan} onChange={(e) => setPlan(e.target.value as PlanId)} className={cn(field, "h-12")}>{PLANS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
            </Labeled>
            {plan !== "DECOUVERTE" && (
              <Labeled label="Durée">
                <select value={months} onChange={(e) => setMonths(e.target.value)} className={cn(field, "h-12")}>{DURATIONS.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}</select>
              </Labeled>
            )}
          </div>
          <p className="mt-3 text-[15px] text-zinc-400">{plan === "DECOUVERTE" ? "L'offre payante s'arrête tout de suite." : sameTerm ? "La durée s'ajoute à la période en cours." : "L'offre actuelle est remplacée tout de suite."} Aucun paiement n&apos;est demandé, et rien n&apos;est compté dans les revenus.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="submit" disabled={busy} className={button.primary}>{busy && <Busy />} Enregistrer l&apos;offre</button>
            <button type="button" disabled={busy} onClick={() => setOpen(null)} className={button.quiet}>Annuler</button>
          </div>
        </form>
      )}

      {open === "suspend" && (
        <form onSubmit={submit(() => AdminService.suspend(user.id, true, reason), "Compte suspendu.")} className="mt-5 rounded-xl bg-white/5 p-4">
          <p className="text-[15px] text-zinc-300">Le commerçant ne pourra plus se connecter ni faire de retrait. Ses agents ne répondront plus et ses liens de paiement seront bloqués. Ses données et son solde sont gardés.</p>
          <div className="mt-4">
            <Labeled label="Motif" hint="Visible seulement par l'administration.">
              <input required autoFocus maxLength={500} value={reason} onChange={(e) => setReason(e.target.value)} className={cn(field, "h-12")} />
            </Labeled>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="submit" disabled={busy} className={button.danger}>{busy && <Busy />} Confirmer la suspension</button>
            <button type="button" disabled={busy} onClick={() => setOpen(null)} className={button.quiet}>Annuler</button>
          </div>
        </form>
      )}

      <form onSubmit={submit(() => AdminService.setNote(user.id, note), "Note enregistrée.")} className="mt-5 border-t border-white/10 pt-5">
        <Labeled label="Note interne" hint="Visible seulement par l'administration.">
          <textarea rows={2} maxLength={2000} value={note} onChange={(e) => setNote(e.target.value)} className={cn(field, "py-3")} />
        </Labeled>
        {note.trim() !== (user.adminNote ?? "") && <button type="submit" disabled={busy} className={cn(button.quiet, "mt-3")}>{busy && <Busy />} Enregistrer la note</button>}
      </form>
    </Section>
  );
}
