"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { authTitle, Field, FormError, Submit } from "@/components/auth/fields";
import { AgentService } from "@/services/agent.service";
import { AuthServices } from "@/services/auth.service";
import { useUserAuthStore } from "@/store/userAuthStore";

const schema = z.object({
  email: z.string().trim().email("Entrez une adresse email valide."),
  password: z.string().min(1, "Entrez votre mot de passe."),
});

export function LoginForm() {
  const router = useRouter();
  const login = useUserAuthStore((s) => s.login);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [canReset, setCanReset] = useState(false);
  useEffect(() => {
    AuthServices.passwordResetEnabled().then(setCanReset).catch(() => {});
  }, []);
  const { register, handleSubmit, formState } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });

  const onSubmit = handleSubmit(async (values) => {
    setBusy(true);
    const message = await login(values);
    setError(message);
    if (message) return setBusy(false);
    // Un compte sans agent reprend la mise en service là où elle s'est arrêtée
    const agents = await AgentService.getAll().catch(() => null);
    router.push(agents?.length === 0 ? "/bienvenue" : "/dashboard");
  });

  return (
    <>
      <h1 className={authTitle}>Bon retour</h1>
      <p className="mt-3 text-soft">Pas encore de compte ? <Link href="/auth/register" className="font-semibold text-leaf underline underline-offset-4">Créer un compte</Link></p>
      <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
        <Field label="Adresse email" type="email" autoComplete="email" error={formState.errors.email?.message} {...register("email")} />
        <Field label="Mot de passe" type="password" autoComplete="current-password" error={formState.errors.password?.message} {...register("password")} />
        <FormError>{error}</FormError>
        <Submit type="submit" loading={busy}>Se connecter</Submit>
        {canReset && <Link href="/auth/mot-de-passe-oublie" className="block w-fit rounded py-1 font-semibold text-soft underline underline-offset-4 outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-leaf">Mot de passe oublié ?</Link>}
      </form>
    </>
  );
}
