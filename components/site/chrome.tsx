import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { Wax } from "./wax";

const focus = "outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-leaf";

export function CtaLink({ href, tone = "forest", className, children }: { href: string; tone?: "forest" | "mango" | "line"; className?: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-xl px-6 text-base font-semibold transition-colors",
        focus,
        tone === "forest" && "bg-forest text-paper hover:bg-leaf",
        tone === "mango" && "bg-mango text-forest-deep hover:bg-[#ffc84f]",
        tone === "line" && "border border-ink/25 text-ink hover:border-ink",
        className
      )}
    >
      {children}
    </Link>
  );
}

/** Parties de la page d'accueil, dans l'ordre du défilement. */
const links = [
  { href: "/#vendre", label: "Vendre" },
  { href: "/#reserver", label: "Réserver" },
  { href: "/#fonctionnement", label: "Fonctionnement" },
  { href: "/#tarifs", label: "Tarifs" },
  { href: "/#questions", label: "Questions" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2 focus:text-paper">
        Aller au contenu
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Logo />
        <nav aria-label="Principale" className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={cn("rounded text-[15px] font-medium text-soft hover:text-ink", focus)}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-5">
          <Link href="/auth/login" className={cn("rounded px-2 py-3 text-[15px] font-medium text-ink hover:text-leaf", focus)}>Connexion</Link>
          <CtaLink href="/auth/register" className="hidden h-10 rounded-lg px-4 text-[15px] sm:inline-flex">Créer mon agent</CtaLink>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-forest text-paper">
      <Wax id="wax-pied" className="absolute inset-0 size-full text-paper opacity-[0.06]" />
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="grid gap-8 py-20 md:grid-cols-[1.4fr_1fr] md:items-end md:py-28">
          <h2 className="max-w-[16ch] font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-balance md:text-6xl">
            Le prochain message peut déjà avoir sa réponse.
          </h2>
          <div className="md:justify-self-end">
            <CtaLink href="/auth/register" tone="mango">Créer mon agent</CtaLink>
          </div>
        </div>
        <div className="flex flex-col gap-6 border-t border-paper/20 py-8 text-sm text-paper/80 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3">
            <Logo inverted />
            <a href={`mailto:${CONTACT_EMAIL}`} className="block w-fit rounded hover:text-paper hover:underline">{CONTACT_EMAIL}</a>
            <p className="max-w-sm">Whaazz est un service indépendant, sans lien avec WhatsApp ni Meta.</p>
          </div>
          <nav aria-label="Pied de page" className="grid grid-cols-2 gap-x-10 gap-y-3">
            {[...links, { href: "/auth/login", label: "Connexion" }, { href: "/auth/register", label: "Créer un compte" }, { href: "/mentions-legales", label: "Mentions légales" }, { href: "/confidentialite", label: "Confidentialité" }].map((l) => (
              <Link key={l.href} href={l.href} className="rounded hover:text-paper hover:underline">{l.label}</Link>
            ))}
          </nav>
        </div>
        <p className="pb-8 text-sm text-paper/70">© {new Date().getFullYear()} Whaazz</p>
      </div>
    </footer>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className={cn("flex cursor-pointer list-none items-center justify-between gap-6 rounded py-5 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden", focus)}>
            {f.q.replace(" ?", "\u00a0?")}
            <span aria-hidden="true" className="text-2xl font-normal text-leaf transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="max-w-[62ch] pb-6 leading-relaxed text-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export const faqLd = (items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
