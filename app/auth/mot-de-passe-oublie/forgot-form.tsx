"use client";

import Link from "next/link";
import { useState } from "react";
import { authTitle, Field, FormError, Submit } from "@/components/auth/fields";
import { apiErrorMessage } from "@/lib/api";
import { AuthServices } from "@/services/auth.service";

export function ForgotForm() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await AuthServices.forgotPassword(email);
      setSent(true);
    } catch (err) {
      setError(apiErrorMessage(err, "La demande n'a pas abouti. Réessayez dans un instant."));
    }
    setBusy(false);
  };

  const back = <Link href="/auth/login" className="font-semibold text-leaf underline underline-offset-4">Revenir à la connexion</Link>;

  if (sent) {
    return (
      <div role="status">
        <h1 className={authTitle}>Regardez vos emails</h1>
        <p className="mt-3 text-lg text-soft">Si un compte existe pour <span className="font-semibold text-ink">{email}</span>, un lien vient de partir. Il est valable 30 minutes. Pensez aux indésirables.</p>
        <p className="mt-8">{back}</p>
      </div>
    );
  }
  return (
    <>
      <h1 className={authTitle}>Mot de passe oublié</h1>
      <p className="mt-3 text-soft">Entrez l&apos;adresse de votre compte pour recevoir un lien.</p>
      <form onSubmit={submit} className="mt-8 space-y-5">
        <Field label="Adresse email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <FormError>{error}</FormError>
        <Submit type="submit" loading={busy}>Recevoir le lien</Submit>
        <p>{back}</p>
      </form>
    </>
  );
}
