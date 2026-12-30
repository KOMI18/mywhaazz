"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, ShoppingBag } from "lucide-react";
import * as z from "zod";
import { authTitle, Field, FormError, Steps, Submit } from "@/components/auth/fields";
import { cn } from "@/lib/utils";
import { useUserAuthStore } from "@/store/userAuthStore";

const schema = z.object({
  name: z.string().trim().min(2, "Entrez votre nom."),
  email: z.string().trim().email("Entrez une adresse email valide."),
  password: z.string().min(8, "Choisissez au moins 8 caractères."),
});

const activities = [
  { id: "salling_product", title: "Je vends des produits", text: "Catalogue, stock et commandes", icon: ShoppingBag },
  { id: "booking_management", title: "Je reçois sur rendez-vous", text: "Prestations, créneaux et réservations", icon: CalendarDays },
];

export function RegisterForm() {
  const router = useRouter();
  const createAccount = useUserAuthStore((s) => s.register);
  const [step, setStep] = useState<1 | 2>(1);
  const [modules, setModules] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const { register, handleSubmit, getValues, formState } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (modules.length === 0) return setError("Choisissez au moins une activité.");
    setBusy(true);
    const message = await createAccount({ ...schema.parse(getValues()), module: modules });
    setError(message);
    if (message) return setBusy(false);
    router.push("/bienvenue");
  };

  return (
    <>
      <Steps current={step} />
      {step === 1 ? (
        <>
          <h1 className={authTitle}>Créez votre compte</h1>
          <p className="mt-3 text-soft">Déjà inscrit ? <Link href="/auth/login" className="font-semibold text-leaf underline underline-offset-4">Se connecter</Link></p>
          <form onSubmit={handleSubmit(() => { setError(null); setStep(2); })} noValidate className="mt-8 space-y-5">
            <Field label="Votre nom" autoComplete="name" error={formState.errors.name?.message} {...register("name")} />
            <Field label="Adresse email" type="email" autoComplete="email" error={formState.errors.email?.message} {...register("email")} />
            <Field label="Mot de passe" type="password" autoComplete="new-password" hint="8 caractères minimum" error={formState.errors.password?.message} {...register("password")} />
            <Submit type="submit">Continuer</Submit>
          </form>
        </>
      ) : (
        <form onSubmit={submit}>
          <fieldset>
            <legend className={authTitle}>Quelle est votre activité ?</legend>
            <p className="mt-3 text-soft">Vous pouvez choisir les deux.</p>
            <div className="mt-8 space-y-3">
              {activities.map((a) => {
                const on = modules.includes(a.id);
                return (
                  <label key={a.id} className={cn("flex cursor-pointer items-center gap-4 rounded-2xl border-2 bg-white p-5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-leaf has-[:focus-visible]:ring-offset-2", on ? "border-leaf" : "border-line hover:border-ink/40")}>
                    <span className={cn("grid size-12 shrink-0 place-items-center rounded-xl", on ? "bg-forest text-mango" : "bg-mint text-forest")}><a.icon className="size-6" aria-hidden="true" /></span>
                    <span className="flex-1">
                      <span className="block font-display text-lg font-bold">{a.title}</span>
                      <span className="block text-[15px] text-soft">{a.text}</span>
                    </span>
                    <input type="checkbox" checked={on} onChange={() => { setError(null); setModules(on ? modules.filter((m) => m !== a.id) : [...modules, a.id]); }} className="size-5 accent-leaf" />
                  </label>
                );
              })}
            </div>
          </fieldset>
          <div className="mt-6 space-y-5">
            <FormError>{error}</FormError>
            <Submit type="submit" loading={busy}>Créer mon compte</Submit>
            <button type="button" onClick={() => { setError(null); setStep(1); }} className="mx-auto block rounded px-3 py-2 font-semibold text-soft outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-leaf">Retour</button>
          </div>
        </form>
      )}
    </>
  );
}
