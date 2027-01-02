"use client";

import { useEffect, useState } from "react";
import { button, field, Loading, Section } from "@/components/dashboard/ui";
import { apiErrorMessage } from "@/lib/api";
import { formatMoney, formatNumber } from "@/lib/dashboard";
import { formatPhone } from "@/lib/phone";
import { cn } from "@/lib/utils";
import { AdminService, Customer } from "@/services/admin.service";
import { formatDay } from "./format";

const count = (n: number, one: string, many: string) => `${formatNumber(n)} ${n > 1 ? many : one}`;
const summary = (c: Customer) => [
  c.orders > 0 && `${count(c.orders, "commande", "commandes")}, ${formatMoney(c.spent)} payés`,
  c.bookings > 0 && count(c.bookings, "rendez-vous", "rendez-vous"),
].filter(Boolean).join(", ") || "A écrit à l'agent";
const last = (c: Customer) => c.lastAt ? `Dernier achat ou rendez-vous le ${formatDay(c.lastAt)}` : c.lastMonth ? `Servi en ${new Date(`${c.lastMonth}-15T12:00:00`).toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}` : "";

/** Clients d'un commerçant, regroupés par numéro. */
export function CustomerList({ userId }: { userId: string }) {
  const [text, setText] = useState("");
  const [query, setQuery] = useState({ q: "", page: 1 });
  const [result, setResult] = useState<{ total: number; page: number; pages: number; customers: Customer[] } | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setQuery((old) => (old.q === text.trim() ? old : { q: text.trim(), page: 1 })), 300);
    return () => clearTimeout(timer);
  }, [text]);
  useEffect(() => {
    let current = true;
    AdminService.customers(userId, query)
      .then((r) => { if (current) { setResult(r); setError(""); } })
      .catch((e) => { if (current) setError(apiErrorMessage(e, "Impossible de charger les clients. Réessayez dans un instant.")); });
    return () => { current = false; };
  }, [userId, query]);

  return (
    <Section title={`Clients${result ? ` (${formatNumber(result.total)})` : ""}`}>
      <input type="search" maxLength={100} aria-label="Chercher un client" placeholder="Nom ou numéro" value={text} onChange={(e) => setText(e.target.value)} className={cn(field, "h-11")} />
      <div className="mt-4">
        {error ? <p role="alert" className="text-[#ffb4a9]">{error}</p> : !result ? <Loading label="Chargement des clients" /> : result.customers.length === 0 ? <p className="text-zinc-400">{query.q ? "Aucun client trouvé." : "Aucun client pour le moment."}</p> : (
          <ul className="divide-y divide-white/10">
            {result.customers.map((c) => (
              <li key={c.phone ?? `nom:${c.name}`} className="grid gap-x-6 gap-y-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-2">
                <div className="min-w-0">
                  <p className="break-words font-semibold text-white">{c.name || "Nom inconnu"}</p>
                  <p className="break-words text-[15px] text-zinc-400">{[formatPhone(c.phone), c.location].filter(Boolean).join(", ")}</p>
                </div>
                <div className="text-[15px] text-zinc-400"><p className="text-zinc-200">{summary(c)}</p><p>{last(c)}</p></div>
              </li>
            ))}
          </ul>
        )}
      </div>
      {result && result.pages > 1 && (
        <nav aria-label="Pages des clients" className="mt-4 flex items-center justify-between gap-4">
          <button type="button" disabled={result.page <= 1} onClick={() => setQuery({ ...query, page: result.page - 1 })} className={button.quiet}>Précédents</button>
          <span className="text-[15px] text-zinc-400">Page {result.page} sur {result.pages}</span>
          <button type="button" disabled={result.page >= result.pages} onClick={() => setQuery({ ...query, page: result.page + 1 })} className={button.quiet}>Suivants</button>
        </nav>
      )}
    </Section>
  );
}
