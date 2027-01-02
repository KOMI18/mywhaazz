"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { button, Empty, field, focusRing, Loading, panel, Pill, Tabs } from "@/components/dashboard/ui";
import { apiErrorMessage } from "@/lib/api";
import { formatNumber } from "@/lib/dashboard";
import { planById } from "@/lib/plans";
import { cn } from "@/lib/utils";
import { AdminService, AdminUserRow, UserFilter } from "@/services/admin.service";
import { formatDay, lastSeen } from "./format";

const FILTERS: { value: UserFilter; label: string }[] = [
  { value: "ALL", label: "Tous" },
  { value: "PAYING", label: "Offre payante" },
  { value: "EXPIRING", label: "Finit sous 7 jours" },
  { value: "SUSPENDED", label: "Suspendus" },
  { value: "NO_AGENT", label: "Sans agent" },
  { value: "OFFLINE", label: "Agent hors ligne" },
  { value: "INACTIVE", label: "Sans visite depuis 14 jours" },
];
const count = (n: number, one: string, many: string) => `${formatNumber(n)} ${n > 1 ? many : one}`;
type Result = { total: number; page: number; pages: number; users: AdminUserRow[] };

export function UserList() {
  const [text, setText] = useState("");
  const [query, setQuery] = useState<{ q: string; filter: UserFilter; page: number }>({ q: "", filter: "ALL", page: 1 });
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  // Attend la fin de la frappe avant de chercher
  useEffect(() => {
    const timer = setTimeout(() => setQuery((old) => (old.q === text.trim() ? old : { ...old, q: text.trim(), page: 1 })), 300);
    return () => clearTimeout(timer);
  }, [text]);

  useEffect(() => {
    let current = true;
    AdminService.users(query)
      .then((r) => { if (current) { setResult(r); setError(""); } })
      .catch((e) => { if (current) setError(apiErrorMessage(e, "Impossible de charger les commerçants. Réessayez dans un instant.")); });
    return () => { current = false; };
  }, [query]);

  return (
    <section aria-labelledby="commercants" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="commercants" className="font-display text-xl font-bold tracking-tight text-white">Commerçants {result && <span role="status" className="text-base font-medium text-zinc-400">{formatNumber(result.total)}</span>}</h2>
        <input type="search" maxLength={100} aria-label="Chercher un commerçant" placeholder="Nom, email ou entreprise" value={text} onChange={(e) => setText(e.target.value)} className={cn(field, "h-11 sm:w-80")} />
      </div>
      <Tabs label="Filtrer les commerçants" options={FILTERS} value={query.filter} onChange={(filter) => setQuery({ ...query, filter, page: 1 })} />
      {error ? <p role="alert" className="text-[#ffb4a9]">{error}</p> : !result ? <Loading label="Chargement des commerçants" /> : result.users.length === 0 ? <Empty title="Aucun commerçant">Changez la recherche ou le filtre.</Empty> : (
        <>
          <ul className={cn(panel, "divide-y divide-white/10 py-2 sm:py-2")}>
            {result.users.map((u) => (
              <li key={u.id}>
                <Link href={`/dashboard/admin/${u.id}`} className={cn("-mx-2 grid gap-x-6 gap-y-2 rounded-lg px-2 py-4 hover:bg-white/5 md:grid-cols-[2fr_1.4fr_1.4fr_auto] md:items-center", focusRing)}>
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-white">{u.business || u.name || u.email}</span>
                    <span className="block truncate text-[15px] text-zinc-400">{[u.business && u.name, u.email].filter(Boolean).join(", ")}</span>
                  </span>
                  <span className="text-[15px] text-zinc-400"><span className="block text-zinc-200">{lastSeen(u.lastSeenAt)}</span>Inscrit le {formatDay(u.createdAt)}</span>
                  <span className="text-[15px] text-zinc-400"><span className="block text-zinc-200">{u.agents ? `${u.connected} agent${u.connected > 1 ? "s" : ""} en ligne sur ${u.agents}` : "Aucun agent"}</span>{count(u.contacts, "client", "clients")} ce mois, {count(u.orders, "commande", "commandes")}</span>
                  <span className="md:w-28 md:text-right">{u.suspendedAt ? <Pill tone="bad">Suspendu</Pill> : <Pill tone={u.plan === "DECOUVERTE" ? "info" : "good"}>{planById(u.plan).name}</Pill>}{query.filter === "EXPIRING" && u.planUntil && <span className="mt-1 block text-sm text-zinc-400">{formatDay(u.planUntil)}</span>}</span>
                </Link>
              </li>
            ))}
          </ul>
          {result.pages > 1 && (
            <nav aria-label="Pages" className="flex items-center justify-between gap-4">
              <button type="button" disabled={result.page <= 1} onClick={() => setQuery({ ...query, page: result.page - 1 })} className={button.quiet}>Précédents</button>
              <span className="text-[15px] text-zinc-400">Page {result.page} sur {result.pages}</span>
              <button type="button" disabled={result.page >= result.pages} onClick={() => setQuery({ ...query, page: result.page + 1 })} className={button.quiet}>Suivants</button>
            </nav>
          )}
        </>
      )}
    </section>
  );
}
