"use client";

import { Availability, TimeSlot } from "@/types/booking";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { fr } from "date-fns/locale";
import { cn } from "@/lib/utils";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  isToday,
  getDay,
} from "date-fns";
import {
  Plus,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock,
  Users,
  X,
} from "lucide-react";
import { FieldLabel } from "./sub-content";
import { Input } from "../ui/input";
export function Step3({
  availabilities,
  setAvailabilities,
  duration,
}: {
  availabilities: Partial<Availability>[] ;
  setAvailabilities: React.Dispatch<React.SetStateAction<Partial<Availability>[]>>;
  duration: string;
}) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [tempStartTime, setTempStartTime] = useState("10:00");
  const [tempCapacity, setTempCapacity] = useState("15");

  const daysInMonth = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const firstDayOfWeek = getDay(startOfMonth(currentMonth));

  const addTimeSlot = () => {
    if (!selectedDate) return;
    const [hours, minutes] = tempStartTime.split(":").map(Number);
    const endMinutesTotal = hours * 60 + minutes + Number(duration);
    const endHours = Math.floor(endMinutesTotal / 60) % 24;
    const endMinutes = endMinutesTotal % 60;
    const endTimeStr = `${String(endHours).padStart(2, "0")}:${String(endMinutes).padStart(2, "0")}`;
    const specificDate = new Date(selectedDate);
    specificDate.setHours(hours, minutes, 0, 0);
    setAvailabilities([
      ...availabilities,
      {
        specificDate: specificDate.toISOString(),
        startTime: tempStartTime,
        endTime: endTimeStr,
        maxCapacity: Number(tempCapacity),
      },
    ]);
  };

  const removeSlot = (index: number) => {
    setAvailabilities(availabilities.filter((_, i) => i !== index));
  };

  const currentDaySlots = availabilities.filter(
    (av) => {
       if(selectedDate && av.specificDate) return isSameDay(new Date(av.specificDate), selectedDate)

    }
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      {/* Calendar */}
      <div className="lg:col-span-7 bg-[#0a0a12] rounded-xl border border-zinc-800 p-5">
        {/* Nav */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
              <CalendarDays className="w-3.5 h-3.5 text-emerald-500" />
            </div>
            <span className="text-sm font-bold text-white tracking-tight capitalize">
              {format(currentMonth, "MMMM yyyy", { locale: fr })}
            </span>
          </div>
          <div className="flex gap-1.5">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              className="w-8 h-8 bg-[#181826] border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              className="w-8 h-8 bg-[#181826] border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {["Di", "Lu", "Ma", "Me", "Je", "Ve", "Sa"].map((d) => (
            <div
              key={d}
              className="text-center text-[10px] font-bold text-zinc-600 uppercase tracking-widest py-1"
            >
              {d}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Empty cells for offset */}
          {Array.from({ length: firstDayOfWeek }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}

          {daysInMonth.map((day, idx) => {
            const isSelected =
              selectedDate && isSameDay(day, selectedDate);
            const hasSlots = availabilities.some((av) => {
              if (!av?.specificDate) return false; 
              
              return isSameDay(new Date(av.specificDate), day);
            });

            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedDate(day)}
                className={cn(
                  "h-10 text-sm rounded-xl font-semibold transition-all flex flex-col items-center justify-center relative border",
                  isSelected
                    ? "bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                    : "bg-transparent border-transparent text-zinc-400 hover:bg-white/5 hover:border-zinc-800 hover:text-white",
                  isToday(day) && !isSelected
                    ? "border-emerald-500/40 text-emerald-500"
                    : ""
                )}
              >
                <span>{format(day, "d")}</span>
                {hasSlots && (
                  <span
                    className={cn(
                      "absolute bottom-1.5 w-1 h-1 rounded-full",
                      isSelected ? "bg-white/80" : "bg-emerald-500"
                    )}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Slot panel */}
      <div className="lg:col-span-4 bg-[#0a0a12] w-[300px] rounded-xl border border-zinc-800 p-5 flex flex-col gap-4">
        {/* Panel header */}
        <div className="flex items-center gap-2 pb-3 border-b border-zinc-800">
          <Clock className="w-3.5 h-3.5 text-emerald-500" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
            {selectedDate
              ? format(selectedDate, "dd MMMM yyyy", { locale: fr })
              : "Sélectionnez un jour"}
          </span>
        </div>

        {/* Add slot form */}
        <div className="bg-[#181826] rounded-xl border border-zinc-800 p-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <FieldLabel>Heure début</FieldLabel>
              <Input
                type="time"
                value={tempStartTime}
                onChange={(e) => setTempStartTime(e.target.value)}
                className="h-9 bg-[#0a0a12] border-zinc-800 text-sm text-white focus-visible:ring-emerald-500/30 focus-visible:border-emerald-500/50"
              />
            </div>
            <div className="space-y-1">
              <FieldLabel>Capacité</FieldLabel>
              <Input
                type="number"
                value={tempCapacity}
                onChange={(e) => setTempCapacity(e.target.value)}
                className="h-9 bg-[#0a0a12] border-zinc-800 text-sm text-white focus-visible:ring-emerald-500/30 focus-visible:border-emerald-500/50"
              />
            </div>
          </div>
          <Button
            type="button"
            onClick={addTimeSlot}
            variant="outline"
            className="w-full h-9 bg-transparent border-zinc-700 text-emerald-500 text-xs font-bold hover:bg-emerald-500/8 hover:border-emerald-500/40 hover:text-emerald-400"
          >
            Planifier sur cette journée
          </Button>
        </div>

        {/* Slots list */}
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-600">
            Sessions configurées ({currentDaySlots.length})
          </p>
          <div className="space-y-2 max-h-44 overflow-y-auto pr-0.5">
            {currentDaySlots.length === 0 ? (
              <p className="text-xs text-zinc-600 italic py-4 text-center border border-dashed border-zinc-800 rounded-xl">
                Aucune session pour le moment.
              </p>
            ) : (
              currentDaySlots.map((slot) => {
                const idx = availabilities.indexOf(slot);
                return (
                  <div
                    key={idx}
                    className="flex items-center justify-between bg-[#181826] px-4 py-2.5 rounded-xl border border-zinc-800 text-sm animate-in fade-in-50 duration-200"
                  >
                    <span className="font-bold text-white text-sm">
                      {slot.startTime} — {slot.endTime}
                    </span>
                    <span className="flex items-center gap-1.5 text-zinc-500 text-[11px] bg-[#0a0a12] px-2.5 py-1 rounded-full border border-zinc-800">
                      <Users className="w-3 h-3" />
                      {slot.maxCapacity} places
                    </span>
                    <button
                      type="button"
                      onClick={() => removeSlot(idx)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-zinc-600 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}