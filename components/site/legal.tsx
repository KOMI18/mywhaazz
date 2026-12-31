import { SiteFooter, SiteHeader } from "@/components/site/chrome";

/** Page de texte : un titre et des parties. */
export function LegalPage({ title, sections }: { title: string; sections: { title: string; body: React.ReactNode }[] }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main id="contenu" className="mx-auto max-w-3xl px-5 py-14 md:py-20">
        <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-balance md:text-5xl">{title}</h1>
        <div className="mt-12 space-y-10">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-2xl font-bold tracking-tight">{s.title}</h2>
              <div className="mt-3 space-y-3 leading-relaxed text-soft [&_a]:text-leaf [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">{s.body}</div>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
