"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatNumber } from "@/lib/dashboard";

export type Point = { day: string; value: number };
const COLOR = "#1fa873";
const label = (day: string, options: Intl.DateTimeFormatOptions) => new Date(`${day}T12:00:00`).toLocaleDateString("fr-FR", options);
const short = (day: string) => label(day, { day: "numeric", month: "short" });
const compact = (n: number) => (n >= 1e6 ? `${formatNumber(n / 1e6)} M` : n >= 1000 ? `${formatNumber(n / 1000)} k` : String(n));

function Tip({ active, point, name, format }: { active?: boolean; point?: Point; name: string; format: (n: number) => string }) {
  if (!active || !point) return null;
  return (
    <div className="rounded-xl border border-white/15 bg-[#0a1511] px-4 py-3 text-sm text-zinc-200 shadow-xl">
      <p className="mb-1.5 font-semibold text-white">{label(point.day, { weekday: "long", day: "numeric", month: "long" })}</p>
      <p>{name} : <span className="font-semibold tabular-nums text-white">{format(point.value)}</span></p>
    </div>
  );
}

/** Une seule mesure par jour, avec le détail en tableau. */
export function ActivityChart({ name, points, format }: { name: string; points: Point[]; format: (n: number) => string }) {
  return (
    <>
      <div className="h-64" role="img" aria-label={`${name} par jour. Le détail est dans le tableau sous le graphique.`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={points} margin={{ top: 4, right: 0, left: 0, bottom: 0 }} accessibilityLayer={false}>
            <CartesianGrid vertical={false} stroke="#ffffff" strokeOpacity={0.08} />
            <XAxis dataKey="day" tickFormatter={short} tickLine={false} axisLine={{ stroke: "#ffffff", strokeOpacity: 0.2 }} tick={{ fill: "#a3b3ab", fontSize: 12 }} minTickGap={28} />
            <YAxis tickFormatter={compact} tickLine={false} axisLine={false} tick={{ fill: "#a3b3ab", fontSize: 12 }} width={48} allowDecimals={false} />
            <Tooltip content={(props) => <Tip active={props.active} point={props.payload?.[0]?.payload} name={name} format={format} />} cursor={{ fill: "#ffffff", fillOpacity: 0.05 }} />
            <Bar dataKey="value" fill={COLOR} maxBarSize={24} radius={[4, 4, 0, 0]} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <details className="mt-4 text-sm text-zinc-300">
        <summary className="w-fit cursor-pointer rounded py-1 font-medium underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[#f5b52e]">Voir le tableau</summary>
        <div className="mt-3 max-h-64 overflow-auto">
          <table className="w-full text-left tabular-nums">
            <thead className="text-zinc-400"><tr><th className="py-2 font-medium">Jour</th><th className="py-2 text-right font-medium">{name}</th></tr></thead>
            <tbody>
              {points.map((p) => <tr key={p.day} className="border-t border-white/10"><td className="py-2">{short(p.day)}</td><td className="py-2 text-right">{format(p.value)}</td></tr>)}
            </tbody>
          </table>
        </div>
      </details>
    </>
  );
}
