import type { Metadata } from "next";
import { AuthShell, asideTitle } from "@/components/auth/shell";
import { ForgotForm } from "./forgot-form";

export const metadata: Metadata = { title: "Mot de passe oublié", robots: { index: false } };

export default function Page() {
  return (
    <AuthShell aside={<p className={asideTitle}>Un email, et vous revoilà.</p>}>
      <ForgotForm />
    </AuthShell>
  );
}
