'use client';

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BookingType } from "@/types/booking";
import { Label } from "../ui/label";
import { FieldLabel } from "./sub-content";


export function Step2({
  duration,
  setDuration,
  maxCapacity,
  setMaxCapacity,
  bookingType,
}: {
  duration: string;
  setDuration: (v: string) => void;
  maxCapacity: string;
  setMaxCapacity: (v: string) => void;
  bookingType: BookingType;
}) {
  return (
    <div className="space-y-5">
      <p className="text-sm text-zinc-500 leading-relaxed">
        Définissez les bases temporelles par défaut applicables à vos créneaux
        horaires.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <FieldLabel>Durée par défaut d'une session</FieldLabel>
          <div className="relative">
            <Input
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="h-11 pr-14 bg-[#0a0a12] border-zinc-800 text-white focus-visible:ring-emerald-500/30 focus-visible:border-emerald-500/50"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-zinc-600 pointer-events-none">
              Min
            </span>
          </div>
        </div>

        {bookingType === "CAPACITY" && (
          <div className="space-y-1.5">
            <FieldLabel>Capacité maximale globale</FieldLabel>
            <div className="relative">
              <Input
                type="number"
                value={maxCapacity}
                onChange={(e) => setMaxCapacity(e.target.value)}
                className="h-11 pr-16 bg-[#0a0a12] border-zinc-800 text-white focus-visible:ring-emerald-500/30 focus-visible:border-emerald-500/50"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-zinc-600 pointer-events-none">
                Places
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}