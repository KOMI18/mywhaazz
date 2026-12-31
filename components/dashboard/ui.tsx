import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/** Éléments communs à toutes les pages de l'espace de gestion. */
export const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-[#f5b52e]";
export const panel = "rounded-2xl bg-[#12201a] p-5 sm:p-6";
export const field = cn("w-full rounded-xl border border-white/15 bg-[#0a1511] px-3.5 text-base text-white placeholder:text-zinc-500 aria-invalid:border-[#ffb4a9]", focusRing);
export const button = {
  primary: cn("inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#f5b52e] px-5 text-[15px] font-semibold text-[#072a20] hover:bg-[#ffc84f] disabled:opacity-60", focusRing),
  quiet: cn("inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white/10 px-4 text-[15px] font-semibold text-white hover:bg-white/15 disabled:opacity-60", focusRing),
  danger: cn("inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-[15px] font-semibold text-[#ffb4a9] hover:bg-[#c0392b]/25 disabled:opacity-60", focusRing),
};
const tones = {
  good: "bg-emerald-400/15 text-emerald-300",
  wait: "bg-[#f5b52e]/15 text-[#f5b52e]",
  info: "bg-sky-400/15 text-sky-300",
  bad: "bg-[#c0392b]/25 text-[#ffb4a9]",
};
export type Tone = keyof typeof tones;

export function Pill({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return <span className={cn("inline-flex w-fit items-center whitespace-nowrap rounded-full px-3 py-1 text-sm font-semibold", tones[tone])}>{children}</span>;
}

export function PageHeader({ title, intro, children }: { title: string; intro?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="break-words font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">{title}</h1>
        {intro && <p className="mt-1 text-zinc-400">{intro}</p>}
      </div>
      {children}
    </header>
  );
}

export function Section({ title, intro, className, children }: { title: string; intro?: React.ReactNode; className?: string; children: React.ReactNode }) {
  return (
    <section className={cn(panel, className)}>
      <h2 className="font-display text-xl font-bold tracking-tight text-white">{title}</h2>
      {intro && <p className="mt-1 max-w-[65ch] text-[15px] text-zinc-400">{intro}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function Labeled({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[15px] font-medium text-zinc-200">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-sm text-zinc-400">{hint}</span>}
    </label>
  );
}

/** Choix sous forme de cartes ; `multiple` pour en cocher plusieurs. */
export function Choices<T extends string>({ legend, name, options, value, multiple, onChange }: {
  legend: string; name: string; options: { value: T; label: string; detail?: string }[]; value: T[]; multiple?: boolean; onChange: (value: T[]) => void;
}) {
  return (
    <fieldset>
      <legend className="sr-only">{legend}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((o) => {
          const on = value.includes(o.value);
          return (
            <label key={o.value} className={cn("flex cursor-pointer gap-3 rounded-xl border p-4 has-focus-visible:ring-2 has-focus-visible:ring-[#f5b52e]", on ? "border-[#f5b52e] bg-[#f5b52e]/10" : "border-white/15 hover:bg-white/5")}>
              <input
                type={multiple ? "checkbox" : "radio"} name={name} checked={on} className="mt-1 size-4 shrink-0 accent-[#f5b52e] outline-none"
                onChange={() => onChange(!multiple ? [o.value] : on ? value.filter((v) => v !== o.value) : [...value, o.value])}
              />
              <span><span className="block font-semibold text-white">{o.label}</span>{o.detail && <span className="mt-0.5 block text-[15px] text-zinc-400">{o.detail}</span>}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export const Busy = () => <Loader2 className="size-4 animate-spin" aria-hidden="true" />;

export function Loading({ label }: { label: string }) {
  return (
    <div role="status" className="space-y-4">
      <span className="sr-only">{label}</span>
      {[0, 1, 2].map((i) => <div key={i} className="h-28 animate-pulse rounded-2xl bg-white/5" />)}
    </div>
  );
}

export function Empty({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className={cn(panel, "py-14 text-center")}>
      <p className="font-display text-xl font-bold text-white">{title}</p>
      {children && <div className="mx-auto mt-2 max-w-[50ch] text-zinc-400">{children}</div>}
    </div>
  );
}

/** Filtres sur une ligne, défilables au doigt sur téléphone. */
export function Tabs<T extends string>({ label, options, value, onChange }: { label: string; options: { value: T; label: string }[]; value: T; onChange: (value: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex w-fit max-w-full overflow-x-auto rounded-xl bg-[#12201a] p-1">
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)} className={cn("h-10 shrink-0 rounded-lg px-4 text-[15px] font-medium", focusRing, value === o.value ? "bg-white/15 text-white" : "text-zinc-400 hover:text-white")}>{o.label}</button>
      ))}
    </div>
  );
}
