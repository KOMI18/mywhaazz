import Link from "next/link";
import { CtaLink, Faq, faqLd, SiteFooter, SiteHeader } from "./chrome";
import { jsonLd, SITE_URL } from "@/lib/site";

export type UseCase = {
  path: string;
  name: string;
  h1: string;
  intro: string;
  visual: React.ReactNode;
  blocks: { h: string; p: string }[];
  forWho: { h: string; items: string[] };
  faq: { q: string; a: string }[];
  other: { href: string; label: string };
};

/** Espaces insécables autour des guillemets et de la ponctuation double. */
const nbsp = (s: string) => s.replace(/« /g, "«\u00a0").replace(/ ([»?!:;])/g, "\u00a0$1");
const h2 = "font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-balance md:text-4xl";

export function UseCasePage(u: UseCase) {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: u.name, item: SITE_URL + u.path },
      ] },
      faqLd(u.faq),
    ],
  };
  return (
    <div className="min-h-screen bg-paper text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <SiteHeader />
      <main id="contenu">
        <section className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <nav aria-label="Fil d'Ariane" className="mb-6 text-sm text-soft">
              <Link href="/" className="hover:underline">Accueil</Link> <span aria-hidden="true">/</span> <span aria-current="page">{u.name}</span>
            </nav>
            <h1 className="font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] text-balance md:text-6xl">{u.h1}</h1>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-soft">{nbsp(u.intro)}</p>
            <CtaLink href="/auth/register" className="mt-8 w-full sm:w-auto">Créer mon agent</CtaLink>
          </div>
          {u.visual}
        </section>
        <section className="border-y border-line bg-white">
          <div className="mx-auto max-w-6xl space-y-14 px-5 py-20 md:space-y-20 md:py-28">
            {u.blocks.map((b) => (
              <div key={b.h} className="grid gap-4 md:grid-cols-2 md:gap-16">
                <h2 className={h2}>{b.h}</h2>
                <p className="text-lg leading-relaxed text-soft">{nbsp(b.p)}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:gap-16">
          <h2 className={h2}>{u.forWho.h}</h2>
          <ul className="divide-y divide-line border-y border-line">
            {u.forWho.items.map((x) => <li key={x} className="py-4 text-lg">{x}</li>)}
          </ul>
        </section>
        <section className="border-t border-line bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.7fr]">
            <h2 className={h2}>Vos questions</h2>
            <div>
              <Faq items={u.faq} />
              <p className="mt-8 text-soft">À voir aussi : <Link href={u.other.href} className="font-semibold text-leaf underline underline-offset-4">{u.other.label}</Link></p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
