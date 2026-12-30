"use client";

import Link from "next/link";
import { useState } from "react";
import { authTitle, Field, FormError, Submit } from "@/components/auth/fields";
import { apiErrorMessage } from "@/lib/api";
import { AuthServices } from "@/services/auth.service";

export function ResetForm() {
  const [password, setPassword] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) return setError("Choisissez au moins 8 caractères.");
    setBusy(true);
    setError(null);
    try {
      // Le jeton est après # : il n'est jamais envoyé au serveur du site
      await AuthServices.resetPassword(window.location.hash.slice(1), password);
      window.history.replaceState(null, "", window.location.pathname);
      setDone(true);
    } catch (err) {
      setError(apiErrorMessage(err, "Le changement n'a pas abouti. Réessayez dans un instant."));
    }
    setBusy(false);
  };

  if (done) {
    return (
      <div role="status">
        <h1 className={authTitle}>Mot de passe modifié</h1>
        <p className="mt-3 text-lg text-soft">Vous pouvez vous connecter avec le nouveau.</p>
        <Link href="/auth/login" className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-xl bg-forest px-6 font-semibold text-paper outline-none hover:bg-leaf focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2">Se connecter</Link>
      </div>
    );
  }
  return (
    <>
      <h1 className={authTitle}>Nouveau mot de passe</h1>
      <form onSubmit={submit} noValidate className="mt-8 space-y-5">
        <Field label="Mot de passe" type="password" autoComplete="new-password" hint="8 caractères minimum" value={password} onChange={(e) => setPassword(e.target.value)} />
        <FormError>{error}</FormError>
        <Submit type="submit" loading={busy}>Enregistrer</Submit>
        <p><Link href="/auth/mot-de-passe-oublie" className="font-semibold text-soft underline underline-offset-4 hover:text-ink">Demander un nouveau lien</Link></p>
      </form>
    </>
  );
}
