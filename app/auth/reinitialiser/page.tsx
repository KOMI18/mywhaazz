import type { Metadata } from "next";
import { AuthShell, asideTitle } from "@/components/auth/shell";
import { ResetForm } from "./reset-form";

export const metadata: Metadata = { title: "Nouveau mot de passe", robots: { index: false } };

export default function Page() {
  return (
    <AuthShell aside={<p className={asideTitle}>Un email, et vous revoilà.</p>}>
      <ResetForm />
    </AuthShell>
  );
}
