"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Busy, button, Choices, Empty, field, Labeled, Loading, PageHeader, panel, Pill, Section, Tone } from "@/components/dashboard/ui";
import { apiErrorMessage } from "@/lib/api";
import { formatMoney } from "@/lib/dashboard";
import { formatPhone } from "@/lib/phone";
import { cn } from "@/lib/utils";
import { Operator, OPERATORS, Payout, Wallet, WalletService } from "@/services/wallet.service";

const formatDate = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
const STATUS: Record<Payout["status"], { label: string; tone: Tone }> = {
  REQUESTED: { label: "En attente", tone: "wait" },
  AWAITING_APPROVAL: { label: "En attente", tone: "wait" },
  PROCESSING: { label: "En cours d'envoi", tone: "info" },
  SUCCESS: { label: "Reçu", tone: "good" },
  FAILED: { label: "Non abouti", tone: "bad" },
  CANCELLED: { label: "Refusé", tone: "bad" },
};

function Withdraw({ wallet, onDone, onCancel }: { wallet: Wallet; onDone: () => void; onCancel: () => void }) {
  const [amount, setAmount] = useState(String(wallet.available));
  const [operator, setOperator] = useState<Operator[]>([]);
  const [phone, setPhone] = useState("");
  const [holder, setHolder] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!operator[0]) return setError("Choisissez Orange Money ou MTN MoMo.");
    setBusy(true);
    setError("");
    try {
      await WalletService.withdraw({ amount: Number(amount), phone, operator: operator[0], holder, password });
      toast.success("Retrait demandé.");
      onDone();
    } catch (err) {
      setError(apiErrorMessage(err, "Le retrait n'a pas pu être demandé."));
      setBusy(false);
    }
  };
  return (
    <form onSubmit={submit} className="mt-6 space-y-5 border-t border-white/10 pt-6">
      <Choices legend="Recevoir sur" name="operator" options={OPERATORS} value={operator} onChange={setOperator} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Labeled label="Montant en FCFA" hint={`Entre ${formatMoney(wallet.minPayout)} et ${formatMoney(wallet.available)}.`}>
          <input required type="number" inputMode="numeric" min={wallet.minPayout} max={wallet.available} step={1} value={amount} onChange={(e) => setAmount(e.target.value)} className={cn(field, "h-12")} />
        </Labeled>
        <Labeled label="Numéro qui reçoit" hint="Vérifiez-le bien : un envoi ne peut pas être annulé.">
          <input required type="tel" inputMode="tel" autoComplete="tel" placeholder="6XX XX XX XX" value={phone} onChange={(e) => setPhone(e.target.value)} className={cn(field, "h-12")} />
        </Labeled>
        <Labeled label="Nom du titulaire du numéro">
          <input required minLength={3} maxLength={100} autoComplete="name" value={holder} onChange={(e) => setHolder(e.target.value)} className={cn(field, "h-12")} />
        </Labeled>
        <Labeled label="Votre mot de passe Whaazz" hint="Pour protéger votre argent.">
          <input required type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={cn(field, "h-12")} />
        </Labeled>
      </div>
      {error && <p role="alert" className="text-[#ffb4a9]">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={busy} className={button.primary}>{busy && <Busy />} Demander le retrait</button>
        <button type="button" disabled={busy} onClick={onCancel} className={button.quiet}>Annuler</button>
      </div>
    </form>
  );
}

export default function WalletPage() {
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const load = useCallback(() => { WalletService.get().then(setWallet).catch(() => setFailed(true)); }, []);
  useEffect(load, [load]);

  const toggle = async () => {
    if (!wallet) return;
    setBusy(true);
    try {
      await WalletService.setOnlinePayments(!wallet.onlinePayments);
      setWallet({ ...wallet, onlinePayments: !wallet.onlinePayments });
      toast.success(wallet.onlinePayments ? "Vos agents ne donnent plus de lien de paiement." : "Vos agents donnent aussi un lien de paiement.");
    } catch (err) {
      toast.error(apiErrorMessage(err, "Impossible d'enregistrer ce choix."));
    }
    setBusy(false);
  };

  return (
    <div className="max-w-4xl space-y-6 pb-10">
      <PageHeader title="Solde" intro="L'argent payé par vos clients avec le lien de paiement." />
      {!wallet ? failed ? <Empty title="Impossible de charger votre solde">Actualisez la page dans un instant.</Empty> : <Loading label="Chargement du solde" /> : (
        <>
          <section className={panel}>
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <h2 className="text-[15px] text-zinc-300">Disponible pour un retrait</h2>
                <p data-testid="disponible" className="mt-1 font-display text-4xl font-bold tabular-nums tracking-[-0.03em] text-white sm:text-5xl">{formatMoney(wallet.available)}</p>
              </div>
              {!open && <button type="button" disabled={wallet.available < wallet.minPayout} onClick={() => setOpen(true)} className={button.primary}>Retirer</button>}
            </div>
            {wallet.held > 0 && wallet.nextRelease && <p className="mt-4 text-[15px] text-zinc-400">{formatMoney(wallet.held)} en attente. Prochain montant disponible le {formatDate(wallet.nextRelease)}.</p>}
            {open && <Withdraw wallet={wallet} onCancel={() => setOpen(false)} onDone={() => { setOpen(false); load(); }} />}
            <p className="mt-5 text-sm text-zinc-400">Un paiement devient disponible {wallet.holdDays} jours après sa réception. Chaque retrait est ensuite validé par notre partenaire Genuka Pay avant l&apos;envoi.</p>
          </section>

          <Section title="Lien de paiement" intro="L'agent donne votre numéro Mobile Money et un lien, et le client choisit. Avec le lien, la commande est confirmée automatiquement. Les frais du partenaire (environ 3 % + 25 FCFA) sont déduits.">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Pill tone={wallet.onlinePayments ? "good" : "bad"}>{wallet.onlinePayments ? "Activé" : "Désactivé"}</Pill>
              <button type="button" disabled={busy} onClick={toggle} className={button.quiet}>{busy && <Busy />} {wallet.onlinePayments ? "Désactiver" : "Activer"}</button>
            </div>
          </Section>

          {wallet.payouts.length > 0 && (
            <Section title="Retraits">
              <ul className="divide-y divide-white/10">
                {wallet.payouts.map((p) => (
                  <li key={p.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0">
                    <div className="min-w-0">
                      <p className="font-semibold tabular-nums text-white">{formatMoney(p.amount)}</p>
                      <p className="text-[15px] text-zinc-400">{formatDate(p.createdAt)}, {OPERATORS.find((o) => o.value === p.operator)?.label} {formatPhone(p.phone)}</p>
                      {p.failure && <p className="text-[15px] text-[#ffb4a9]">{p.failure} La somme est revenue dans votre solde.</p>}
                    </div>
                    <Pill tone={STATUS[p.status].tone}>{STATUS[p.status].label}</Pill>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <Section title="Paiements reçus">
            {wallet.credits.length === 0 ? <p className="text-zinc-400">Les commandes payées avec le lien s&apos;afficheront ici.</p> : (
              <ul className="divide-y divide-white/10">
                {wallet.credits.map((c) => (
                  <li key={c.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 first:pt-0 last:pb-0">
                    <div className="min-w-0">
                      <p className="break-words font-semibold text-white">Commande n° {c.id}, {c.customer_name || "client sans nom"}</p>
                      <p className="text-[15px] text-zinc-400">{formatDate(c.paidOnlineAt)}, payé {formatMoney(c.totalAmount)}</p>
                      {c.status === "CANCELLED" && <p className="text-[15px] text-[#ffb4a9]">Commande annulée mais payée : remboursez le client.</p>}
                    </div>
                    <p className="font-semibold tabular-nums text-emerald-300">+ {formatMoney(c.netAmount)}</p>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        </>
      )}
    </div>
  );
}
