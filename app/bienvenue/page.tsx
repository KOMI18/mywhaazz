import type { Metadata } from "next";
import { AuthShell, asideTitle } from "@/components/auth/shell";
import { Onboarding } from "./onboarding";

export const metadata: Metadata = { title: "Mise en service", robots: { index: false } };

export default function WelcomePage() {
  return (
    <AuthShell aside={
      <div className="space-y-8">
        <p className={asideTitle}>Votre agent prend bientôt son service.</p>
        <p className="max-w-[40ch] text-lg text-paper/85">Décrivez votre commerce avec vos mots, puis reliez WhatsApp. Tout reste modifiable ensuite.</p>
      </div>
    }>
      <Onboarding />
    </AuthShell>
  );
}
