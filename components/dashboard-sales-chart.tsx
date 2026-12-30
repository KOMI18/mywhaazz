"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { DayPoint, formatMoney, formatNumber } from "@/lib/dashboard";

const PAID = "#1fa873";
const PENDING = "#c98a12";
const SURFACE = "#12201a";
const short = (d: Date) => d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
const compact = (n: number) => (n >= 1e6 ? `${formatNumber(n / 1e6)} M` : n >= 1000 ? `${formatNumber(n / 1000)} k` : String(n));

function Tip({ active, payload }: { active?: boolean; payload?: readonly { payload?: DayPoint }[] }) {
  const p = payload?.[0]?.payload;
  if (!active || !p) return null;
  return (
    <div className="rounded-xl border border-white/15 bg-[#0a1511] px-4 py-3 text-sm text-zinc-200 shadow-xl">
      <p className="mb-1.5 font-semibold text-white">{p.date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}</p>
      <p>Encaissé : <span className="font-semibold tabular-nums text-white">{formatMoney(p.paid)}</span></p>
      <p>À encaisser : <span className="font-semibold tabular-nums text-white">{formatMoney(p.pending)}</span></p>
    </div>
  );
}

export function SalesChart({ series }: { series: DayPoint[] }) {
  return (
    <>
      <div className="mb-4 flex gap-5 text-sm text-zinc-300">
        {[["Encaissé", PAID], ["À encaisser", PENDING]].map(([label, color]) => (
          <span key={label} className="flex items-center gap-2"><span className="size-3 rounded-[4px]" style={{ background: color }} aria-hidden="true" />{label}</span>
        ))}
      </div>
      <div className="h-64" role="img" aria-label="Ventes par jour. Le détail est dans le tableau sous le graphique.">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={series} margin={{ top: 4, right: 0, left: 0, bottom: 0 }} accessibilityLayer={false}>
            <CartesianGrid vertical={false} stroke="#ffffff" strokeOpacity={0.08} />
            <XAxis dataKey="date" tickFormatter={short} tickLine={false} axisLine={{ stroke: "#ffffff", strokeOpacity: 0.2 }} tick={{ fill: "#a3b3ab", fontSize: 12 }} minTickGap={28} />
            <YAxis tickFormatter={compact} tickLine={false} axisLine={false} tick={{ fill: "#a3b3ab", fontSize: 12 }} width={48} allowDecimals={false} />
            <Tooltip content={(props) => <Tip active={props.active} payload={props.payload} />} cursor={{ fill: "#ffffff", fillOpacity: 0.05 }} />
            <Bar dataKey="paid" stackId="v" fill={PAID} stroke={SURFACE} strokeWidth={1} maxBarSize={24} isAnimationActive={false} />
            <Bar dataKey="pending" stackId="v" fill={PENDING} stroke={SURFACE} strokeWidth={1} maxBarSize={24} radius={[4, 4, 0, 0]} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <details className="mt-4 text-sm text-zinc-300">
        <summary className="w-fit cursor-pointer rounded py-1 font-medium underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-primary">Voir le tableau</summary>
        <div className="mt-3 max-h-64 overflow-auto">
          <table className="w-full text-left tabular-nums">
            <thead className="text-zinc-400"><tr><th className="py-2 font-medium">Jour</th><th className="py-2 text-right font-medium">Encaissé</th><th className="py-2 text-right font-medium">À encaisser</th></tr></thead>
            <tbody>
              {series.map((p) => <tr key={p.date.toISOString()} className="border-t border-white/10"><td className="py-2">{short(p.date)}</td><td className="py-2 text-right">{formatMoney(p.paid)}</td><td className="py-2 text-right">{formatMoney(p.pending)}</td></tr>)}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}
