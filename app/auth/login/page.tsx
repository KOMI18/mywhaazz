import type { Metadata } from "next";
import { AuthShell, asideTitle } from "@/components/auth/shell";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Connexion", description: "Connectez-vous à votre espace Whaazz.", robots: { index: false }, alternates: { canonical: "/auth/login" } };

export default function LoginPage() {
  return (
    <AuthShell aside={<p className={asideTitle}>Vos clients vous ont écrit. Voyons la suite.</p>}>
      <LoginForm />
    </AuthShell>
  );
}
