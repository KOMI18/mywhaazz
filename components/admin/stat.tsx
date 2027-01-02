export function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="border-t-2 border-white/20 pt-4">
      <dt className="text-[15px] text-zinc-400">{label}</dt>
      <dd className="mt-1 break-words font-display text-3xl font-bold tracking-tight text-white">{value}</dd>
      {note && <dd className="mt-1 text-sm text-zinc-400">{note}</dd>}
    </div>
  );
}

/** Part d'un total : libellé, nombre et barre. */
export function Share({ label, value, total }: { label: string; value: number; total: number }) {
  const percent = total ? Math.round((value / total) * 100) : 0;
  return (
    <li>
      <p className="flex justify-between gap-4 text-[15px]"><span className="text-zinc-300">{label}</span><span className="shrink-0 tabular-nums text-zinc-400"><span className="font-semibold text-white">{value}</span> ({percent} %)</span></p>
      <div className="mt-1.5 h-2 rounded-full bg-white/10" aria-hidden="true"><div className="h-full rounded-full bg-[#1fa873]" style={{ width: `${percent}%` }} /></div>
    </li>
  );
}
