"use client";

import { useId, useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const box = "w-full rounded-xl border bg-white px-4 text-base text-ink outline-none transition-colors placeholder:text-soft/70 focus:border-leaf focus:ring-2 focus:ring-leaf/25";

type Props = { label: string; hint?: string; error?: string; multiline?: boolean } & Omit<React.ComponentProps<"input">, "id">;

export function Field({ label, hint, error, type, multiline, className, ...props }: Props) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const password = type === "password";
  const shared = {
    id,
    "aria-invalid": !!error,
    "aria-describedby": error || hint ? `${id}-aide` : undefined,
    className: cn(box, multiline ? "min-h-24 py-3" : "h-12", password && "pr-12", error ? "border-[#b3261e]" : "border-ink/25", className),
  };
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-[15px] font-semibold">{label}</label>
      <div className="relative">
        {multiline ? (
          <textarea {...(props as unknown as React.ComponentProps<"textarea">)} {...shared} />
        ) : (
          <input {...props} {...shared} type={password && visible ? "text" : type} />
        )}
        {password && (
          <button type="button" onClick={() => setVisible(!visible)} aria-pressed={visible} aria-label="Afficher le mot de passe" className="absolute right-0 top-0 grid size-12 place-items-center rounded-xl text-soft outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-leaf">
            {visible ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
          </button>
        )}
      </div>
      {(error || hint) && <p id={`${id}-aide`} className={cn("text-sm", error ? "font-medium text-[#b3261e]" : "text-soft")}>{error || hint}</p>}
    </div>
  );
}

export function FormError({ children }: { children?: React.ReactNode }) {
  return <div role="alert">{children && <p className="rounded-xl bg-[#fbe9e7] px-4 py-3 text-[15px] font-medium text-[#8c1d18]">{children}</p>}</div>;
}

export function Submit({ loading, children, className, ...props }: { loading?: boolean } & React.ComponentProps<"button">) {
  return (
    <button {...props} disabled={loading || props.disabled} className={cn("inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-forest px-6 text-base font-semibold text-paper outline-none transition-colors hover:bg-leaf focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 disabled:opacity-60", className)}>
      {loading && <Loader2 className="size-5 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}

export function Steps({ current }: { current: 1 | 2 | 3 | 4 }) {
  const names = ["Compte", "Activité", "Agent", "WhatsApp"];
  return (
    <div className="mb-8">
      <p className="mb-3 text-[15px] text-soft">Étape {current} sur 4 : <span className="font-semibold text-ink">{names[current - 1]}</span></p>
      <div aria-hidden="true" className="grid grid-cols-4 gap-1.5">
        {names.map((n, i) => <span key={n} className={cn("h-1.5 rounded-full", i < current ? "bg-leaf" : "bg-line")} />)}
      </div>
    </div>
  );
}

export const authTitle = "font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-balance";
