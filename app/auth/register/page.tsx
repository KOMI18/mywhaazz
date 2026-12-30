import type { Metadata } from "next";
import { AuthShell, asideTitle } from "@/components/auth/shell";
import { RegisterForm } from "./register-form";

const title = "Créer un compte";
const description = "Créez votre compte Whaazz, décrivez votre activité et reliez votre WhatsApp à un agent IA qui répond à vos clients.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/auth/register" }, openGraph: { title, description, url: "/auth/register", images: "/opengraph-image" } };

export default function RegisterPage() {
  return (
    <AuthShell aside={
      <div className="space-y-8">
        <p className={asideTitle}>Votre agent prend son service aujourd&apos;hui.</p>
        <p className="max-w-[40ch] text-lg text-paper/85">Gardez votre téléphone à portée de main : à la dernière étape, vous scannerez un QR code avec WhatsApp.</p>
      </div>
    }>
      <RegisterForm />
    </AuthShell>
  );
}
