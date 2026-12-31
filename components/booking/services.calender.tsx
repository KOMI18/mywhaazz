"use client";

import { useState } from "react";
import { addMonths, eachDayOfInterval, endOfMonth, format, getDay, isSameDay, isToday, startOfMonth } from "date-fns";
import { fr } from "date-fns/locale";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { button, field, focusRing, Labeled, panel } from "@/components/dashboard/ui";
import { formatMoney } from "@/lib/dashboard";
import { cn } from "@/lib/utils";
import { Resource } from "@/types/booking";
import { QuickAddSlotModal } from "../agents/QuickAddSlotModal";

const WEEK = ["lun", "mar", "mer", "jeu", "ven", "sam", "dim"];

export function ServicesCalendarView({ services }: { services: Resource[] }) {
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const [day, setDay] = useState(() => new Date());
  const [resourceId, setResourceId] = useState("");
  const resource = services.find((s) => s.id === resourceId) ?? services[0];

  const slots = services.flatMap((s) => (s.availabilities ?? []).filter((a) => a.specificDate).map((a) => ({ ...a, date: new Date(a.specificDate!), service: s })));
  const slotsOf = (d: Date) => slots.filter((s) => isSameDay(s.date, d)).sort((a, b) => (a.startTime ?? "").localeCompare(b.startTime ?? ""));
  const today = slotsOf(day);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_22rem] lg:items-start">
      <section aria-label="Calendrier" className={cn(panel, "min-w-0 p-3 sm:p-6")}>
        <div className="mb-4 flex items-center justify-between gap-2 px-1">
          <h2 className="font-display text-xl font-bold tracking-tight text-white first-letter:uppercase" aria-live="polite">{format(month, "MMMM yyyy", { locale: fr })}</h2>
          <div className="flex gap-2">
            <button type="button" aria-label="Mois précédent" onClick={() => setMonth(addMonths(month, -1))} className={cn(button.quiet, "w-11 px-0")}><ChevronLeft className="size-5" aria-hidden="true" /></button>
            <button type="button" aria-label="Mois suivant" onClick={() => setMonth(addMonths(month, 1))} className={cn(button.quiet, "w-11 px-0")}><ChevronRight className="size-5" aria-hidden="true" /></button>
          </div>
        </div>
        <div aria-hidden="true" className="mb-2 grid grid-cols-7 gap-1 text-center text-sm text-zinc-400 sm:gap-2">{WEEK.map((d) => <span key={d}>{d}</span>)}</div>
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {eachDayOfInterval({ start: month, end: endOfMonth(month) }).map((d, i) => {
            const list = slotsOf(d);
            const selected = isSameDay(d, day);
            return (
              <button
                key={d.toISOString()} type="button" aria-pressed={selected} onClick={() => setDay(d)}
                aria-label={`${format(d, "d MMMM", { locale: fr })}, ${list.length} créneau${list.length > 1 ? "x" : ""}`}
                style={i === 0 ? { gridColumnStart: ((getDay(d) + 6) % 7) + 1 } : undefined}
                className={cn("flex h-13 min-w-0 flex-col items-center gap-1 rounded-lg p-1.5 text-[15px] font-semibold tabular-nums sm:h-24 sm:items-stretch sm:rounded-xl sm:p-2 sm:text-left", focusRing,
                  selected ? "bg-[#f5b52e] text-[#072a20]" : "bg-[#0a1511] text-zinc-200 hover:bg-white/10", isToday(d) && !selected && "ring-1 ring-[#f5b52e]")}
              >
                {format(d, "d")}
                {list.length > 0 && <span className={cn("size-1.5 rounded-full sm:hidden", selected ? "bg-[#072a20]" : "bg-emerald-400")} />}
                {list.slice(0, 2).map((s, k) => <span key={k} className={cn("hidden truncate text-sm font-medium sm:block", selected ? "text-[#072a20]" : "text-emerald-300")}>{s.startTime} {s.service.title}</span>)}
                {list.length > 2 && <span className="hidden text-sm font-medium sm:block">et {list.length - 2} de plus</span>}
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="jour" className={panel}>
        <h2 id="jour" className="font-display text-xl font-bold tracking-tight text-white first-letter:uppercase">{format(day, "EEEE d MMMM", { locale: fr })}</h2>
        {today.length === 0 ? <p className="mt-3 text-zinc-400">Aucun créneau ce jour-là.</p> : (
          <ul className="mt-3 divide-y divide-white/10">
            {today.map((s, i) => (
              <li key={i} className="flex justify-between gap-4 py-3.5">
                <div className="min-w-0"><p className="font-semibold tabular-nums text-white">{s.startTime} à {s.endTime}</p><p className="break-words text-[15px] text-zinc-400">{s.service.title}</p></div>
                <p className="shrink-0 text-right text-[15px] tabular-nums text-zinc-300">{formatMoney(s.service.price)}<br />{s.maxCapacity} place{(s.maxCapacity ?? 0) > 1 ? "s" : ""}</p>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-5 space-y-4 border-t border-white/10 pt-5">
          {services.length > 1 && (
            <Labeled label="Prestation à planifier">
              <select value={resource?.id} onChange={(e) => setResourceId(e.target.value)} className={cn(field, "h-12")}>{services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}</select>
            </Labeled>
          )}
          {resource ? <QuickAddSlotModal resourceId={resource.id} bookingType={resource.bookingType} selectedDate={day} /> : <p className="text-zinc-400">Ajoutez d&apos;abord une prestation pour ouvrir des créneaux.</p>}
        </div>
      </section>
    </div>
  );
}
