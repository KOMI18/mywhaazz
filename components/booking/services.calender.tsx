"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Clock, Users, ArrowRight, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { format, addMonths, getDay , subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday } from "date-fns";
import { fr } from "date-fns/locale";
import { QuickAddSlotModal } from "../agents/QuickAddSlotModal";
import { Resource } from "@/types/booking";

interface ServicesCalendarProps {
  services: Resource[]; // Vos ressources / prestations contenant les availabilities
}

export function ServicesCalendarView({ services = [] }: ServicesCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  
  // Gérer l'ID de la ressource sélectionnée pour l'ajout de créneaux
  // On initialise par défaut avec le premier service s'il y en a un
  const [selectedResourceId, setSelectedResourceId] = useState<string>(
    services[0]?.id || ""
  );

  // Trouver dynamiquement l'objet de la ressource sélectionnée
  const activeResource = services.find(s => s.id === selectedResourceId) || services[0];

  // 1. Extraire TOUTES les sessions en protégeant contre les valeurs indéfinies
  const allSessions = (services || []).flatMap((service) =>
    (service.availabilities || []).map((av: any) => ({
      ...av,
      serviceTitle: service.title,
      servicePrice: service.price,
      serviceType: service.bookingType,
    }))
  );

  // Génération des jours du mois courant
  const daysInMonth = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });
  const firstDayOfWeek = getDay(startOfMonth(currentMonth));

  // Filtrer les sessions prévues uniquement pour le jour cliqué (Panneau droit)
  const selectedDaySessions = allSessions.filter((session) =>
    session.specificDate && isSameDay(new Date(session.specificDate), selectedDate)
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-4">
      
      {/* 🗓️ BLOC DE GAUCHE : Le Grand Calendrier Interactif (8 colonnes) */}
      <Card className="lg:col-span-8 bg-[#12201a] border-zinc-800 p-6 rounded-xl">
        <div className="flex items-center justify-between mb-6">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-emerald-500" />
              {format(currentMonth, "MMMM yyyy", { locale: fr })}
            </h3>
            <p className="text-xs text-zinc-500">Sélectionnez une date pour auditer ou ajouter des créneaux.</p>
          </div>
          
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} 
              className="border-zinc-800 text-zinc-400 bg-[#0a1511] hover:bg-zinc-900"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} 
              className="border-zinc-800 text-zinc-400 bg-[#0a1511] hover:bg-zinc-900"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Jours de la semaine */}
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

        {/* Grille des Jours Spacieuse */}
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: firstDayOfWeek }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {daysInMonth.map((day, idx) => {
            const isSelected = isSameDay(day, selectedDate);
            const daySessions = allSessions.filter((s) => s.specificDate && isSameDay(new Date(s.specificDate), day));

            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedDate(day)}
                className={`min-h-[90px] p-2 text-sm rounded-xl font-semibold transition-all flex flex-col justify-between items-start border text-left group relative
                  ${isSelected 
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-600/10' 
                    : 'bg-[#0a1511] border-zinc-800/80 text-zinc-300 hover:bg-zinc-900/80 hover:border-zinc-700'
                  }
                  ${isToday(day) && !isSelected ? 'border-emerald-500 text-emerald-500 bg-emerald-500/5' : ''}
                `}
              >
                <span className={`text-xs px-1.5 py-0.5 rounded-md ${isSelected ? 'bg-white/20 font-bold' : 'text-zinc-400 group-hover:text-white'}`}>
                  {format(day, "d")}
                </span>

                <div className="w-full space-y-1 mt-2">
                  {daySessions.slice(0, 2).map((session, sIdx) => (
                    <div 
                      key={sIdx} 
                      className={`text-[10px] px-1.5 py-0.5 rounded truncate w-full border font-medium
                        ${isSelected 
                          ? 'bg-white/20 border-white/10 text-white' 
                          : 'bg-[#12201a] border-zinc-700/50 text-emerald-400'
                        }`}
                    >
                      {session.startTime} {session.serviceTitle}
                    </div>
                  ))}
                  {daySessions.length > 2 && (
                    <div className={`text-[9px] pl-1 font-bold ${isSelected ? 'text-white/80' : 'text-zinc-500'}`}>
                      + {daySessions.length - 2} autres...
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      {/* 📑 BLOC DE DROITE : Panneau Latéral d'Inspection (4 colonnes) */}
      <div className="lg:col-span-4 space-y-4 w-full">
        <Card className="bg-[#12201a] border-zinc-800 p-6 rounded-xl min-h-[480px] flex flex-col justify-between">
          <div>
            <div className="border-b border-zinc-800 pb-3 mb-4">
              <span className="text-[10px] font-bold tracking-widest text-emerald-500 uppercase">Planning du jour</span>
              <h4 className="text-base font-bold text-white flex items-center gap-2 mt-0.5">
                {format(selectedDate, "dd MMMM yyyy", { locale: fr })}
              </h4>
            </div>

            {/* Liste scrollable des cours/RDV du jour sélectionné */}
            <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
              {selectedDaySessions.length === 0 ? (
                <div className="text-center py-12 bg-[#0a1511]/50 border border-dashed border-zinc-800 rounded-xl px-4">
                  <p className="text-xs text-zinc-500 italic">Aucune prestation ou session planifiée pour cette journée.</p>
                </div>
              ) : (
                selectedDaySessions.map((session, index) => (
                  <div 
                    key={index} 
                    className="p-3.5 bg-[#0a1511] rounded-xl border border-zinc-800/80 hover:border-zinc-700 transition-all space-y-2 group"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-bold px-2 py-0.5 rounded border border-emerald-500/20 uppercase">
                          {session.serviceTitle}
                        </span>
                        <div className="text-sm font-bold text-white mt-1.5 flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-zinc-500" />
                          {session.startTime} <ArrowRight className="h-3 w-3 text-zinc-600" /> {session.endTime}
                        </div>
                      </div>
                      <div className="text-right text-xs font-semibold text-zinc-400 bg-[#12201a] px-2 py-1 rounded-md border border-zinc-800">
                        {session.servicePrice.toLocaleString('fr-FR')} F
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-[11px] text-zinc-500 pt-1 border-t border-zinc-800/60">
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3 text-zinc-600" /> Max: <strong>{session.maxCapacity} places</strong>
                      </span>
                      <span className="text-[10px] text-zinc-600 uppercase tracking-tight">
                        {session.serviceType === "CAPACITY_RECURRENT" ? "Cours Collectif" : "Solo/RDV"}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Bouton d'action et sélecteur de prestation regroupés au pied du panneau droit */}
          <div className="mt-4 pt-4 border-t border-zinc-800/60 space-y-3">
            {services.length > 1 && (
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Planifier pour :</label>
                <select 
                  value={selectedResourceId} 
                  onChange={(e) => setSelectedResourceId(e.target.value)}
                  className="w-full h-9 rounded-lg bg-[#0a1511] border border-zinc-800 text-xs text-zinc-300 px-2 focus:outline-none focus:border-emerald-500"
                >
                  {services.map(s => (
                    <option key={s.id} value={s.id}>{s.title}</option>
                  ))}
                </select>
              </div>
            )}
            
            {activeResource ? (
              <QuickAddSlotModal 
                resourceId={activeResource.id} 
                bookingType={activeResource.bookingType}
                selectedDate={selectedDate} 
              />
            ) : (
              <p className="text-[11px] text-zinc-600 italic text-center">Créez d'abord une prestation pour planifier des créneaux.</p>
            )}
          </div>
        </Card>
      </div>

    </div>
  );
}