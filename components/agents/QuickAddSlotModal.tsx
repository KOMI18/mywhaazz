"use client";

import { button } from "@/components/dashboard/ui";
import { cn } from "@/lib/utils";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Clock, Trash2, CalendarDays, Check } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { toast } from "sonner";
import { useBookingStore } from "@/store/useBookingStore";
import { Availability } from "@/types/booking";


interface QuickAddSlotModalProps {
  resourceId: string;
  bookingType: string;
  selectedDate: Date;
}

export function QuickAddSlotModal({ resourceId, bookingType, selectedDate }: QuickAddSlotModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { quickAddSlot, loading } = useBookingStore();

  // 1. État pour le formulaire du créneau en cours de saisie
  const [startTime, setStartTime] = useState("10:00");
  const [maxCapacity, setMaxCapacity] = useState("15");

  // 2. État pour stocker la liste des créneaux temporaires avant envoi au serveur
  const [tempSlots, setTempSlots] = useState<Array<{ startTime: string; maxCapacity: number }>>([]);

  // Ajouter un créneau à la liste locale
  const handleAddTimeToLocalList = () => {
    // Éviter les doublons exacts d'horaires dans la liste temporaire
    if (tempSlots.some(slot => slot.startTime === startTime)) {
      toast.error("Ce créneau horaire est déjà dans votre liste temporaire.");
      return;
    }

    setTempSlots([...tempSlots, { startTime, maxCapacity: Number(maxCapacity) }]);
    toast.success(`Créneau de ${startTime} ajouté à la liste.`);
  };

  // Retirer un créneau de la liste locale
  const handleRemoveFromLocalList = (indexToRemove: number) => {
    setTempSlots(tempSlots.filter((_, idx) => idx !== indexToRemove));
  };

  // Soumission globale de tous les créneaux empilés
  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (tempSlots.length === 0) {
      toast.error("Veuillez ajouter au moins un créneau horaire.");
      return;
    }

    // Formater tous les créneaux accumulés pour le store / backend
    const slotsToSend: Partial<Availability>[] = tempSlots.map((slot) => {
      const [hours, minutes] = slot.startTime.split(":").map(Number);
      const specificDate = new Date(selectedDate);
      specificDate.setHours(hours, minutes, 0, 0);

      return {
        startTime: slot.startTime,
        maxCapacity: slot.maxCapacity,
        specificDate: specificDate.toISOString(),
        isUnavailableBlock: false,
      };
    });

    // Envoi de la liste complète (le backend va boucler dessus grâce au .map dans Prisma)
    if (!(await quickAddSlot(resourceId, slotsToSend))) return;
    
    // Reset et fermeture
    setTempSlots([]);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      setIsOpen(open);
      if (!open) setTempSlots([]); // Reset la liste si on ferme la modal
    }}>
      <DialogTrigger asChild>
        <button type="button" className={cn(button.quiet, "w-full")}><Plus className="size-4" aria-hidden="true" /> Gérer les créneaux du jour</button>
      </DialogTrigger>
      
      <DialogContent className="bg-[#12201a] border-zinc-800 text-white max-w-md p-6 rounded-xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold flex items-center gap-2 border-b border-zinc-800 pb-3">
            <CalendarDays className="h-5 w-5 text-emerald-500" />
            Sessions du {format(selectedDate, "dd MMMM yyyy", { locale: fr })}
          </DialogTitle>
        </DialogHeader>

        {/* SECTION A : Saisie d'un créneau */}
        <div className="space-y-4 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end bg-[#0a1511] p-3 rounded-xl border border-zinc-800">
            <div className="space-y-1.5">
              <label className="text-[11px] text-zinc-400 font-medium">Début</label>
              <Input 
                type="time" 
                value={startTime} 
                onChange={e => setStartTime(e.target.value)} 
                className="h-10 bg-[#12201a] border-zinc-800 text-white focus-visible:ring-emerald-500/30" 
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-[11px] text-zinc-400 font-medium">Places</label>
              <Input 
                type="number" 
                value={maxCapacity} 
                onChange={e => setMaxCapacity(e.target.value)} 
                disabled={bookingType === "TIME_SLOT"} 
                className="h-10 bg-[#12201a] border-zinc-800 text-white focus-visible:ring-emerald-500/30" 
              />
            </div>

            <Button 
              type="button" 
              onClick={handleAddTimeToLocalList}
              className="h-10 bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-xs flex items-center justify-center gap-1"
            >
              <Plus className="h-4 w-4" /> Inclure
            </Button>
          </div>

          {/* SECTION B : Visualisation de la liste temporaire */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-400 block px-0.5">
              Créneaux à planifier ({tempSlots.length})
            </label>
            
            {tempSlots.length === 0 ? (
              <div className="text-center py-6 bg-[#0a1511]/40 border border-dashed border-zinc-800 rounded-xl text-xs text-zinc-500 italic">
                Aucun créneau sélectionné pour le moment.
              </div>
            ) : (
              <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                {tempSlots.map((slot, index) => (
                  <div 
                    key={index} 
                    className="flex justify-between items-center p-2 bg-[#0a1511] border border-zinc-800/60 rounded-lg text-sm group"
                  >
                    <div className="flex items-center gap-3">
                      <Clock className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="font-bold text-white">{slot.startTime}</span>
                      <span className="text-xs text-zinc-500">
                        ({bookingType === "TIME_SLOT" ? "Solo" : `${slot.maxCapacity} places`})
                      </span>
                    </div>
                    
                    <Button 
                      type="button"
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleRemoveFromLocalList(index)}
                      className="h-7 w-7 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded-md"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SECTION C : Pied de page et envoi global */}
          <div className="flex justify-end gap-3 pt-4 border-t border-zinc-800 mt-4">
            <Button 
              type="button" 
              variant="ghost" 
              onClick={() => setIsOpen(false)} 
              className="text-zinc-400 hover:bg-zinc-800 text-xs h-10"
            >
              Annuler
            </Button>
            <Button 
              type="button"
              disabled={loading || tempSlots.length === 0} 
              onClick={handleFinalSubmit}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs h-10 px-4"
            >
              {loading ? "Planification en cours..." : (
                <span className="flex items-center gap-1.5">
                  <Check className="h-4 w-4" /> Enregistrer les {tempSlots.length} sessions
                </span>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}