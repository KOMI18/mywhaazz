"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { AddServiceModal } from "@/components/booking/add-service-modal";
import { ServicesCalendarView } from "@/components/booking/services.calender";
import { useBookingStore } from "@/store/useBookingStore";
import { useAgentStore } from "@/store/useAgenteStore";
import { Agent } from '@/types/agent';
import { Label } from '@/components/ui/label';
import {
  Form, // Import requis pour englober tes champs de formulaire shadcn
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { QuickAddSlotModal } from "@/components/agents/QuickAddSlotModal";

export const agentSchema = z.object({
  agentId: z.string().min(1, "Veuillez Sélectionner un agent"),
});
export type agentValue = z.infer<typeof agentSchema>;

export default function ServicesPage() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  
  const { booking, getRessource } = useBookingStore();
  const { agents , fetchAgents } = useAgentStore();

  // Initialisation directe du formulaire
  const form = useForm<agentValue>({
    resolver: zodResolver(agentSchema),
    defaultValues: {
      agentId: "",
    }
  });

  // Extraction directe de control sans passer par useFormContext
  const { control, watch } = form;
  
  // On écoute en temps réel les changements de la valeur 'agentId'
  const selectedAgentId = watch("agentId");

  const filteredServices = services.filter((service) =>
    service.title.toLowerCase().includes(search.toLowerCase())
  );

  // Déclencher getRessource dès que l'agent sélectionné change dans le Select
  useEffect(() => {
    fetchAgents();
    if (selectedAgentId) {
      getRessource(selectedAgentId);
    }
  }, [selectedAgentId, getRessource]);

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Catalogue Réservations</h1>
          <p className="text-zinc-500 text-sm">Gérez vos prestations, séances de sport, événements et plannings.</p>
        </div>
        <AddServiceModal onServiceCreated={() => {}} />
      </div>

      {/* Barre de Recherche / Sélection de l'agent */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        {/* On enveloppe les champs dans le composant Form de shadcn */}
        <Form {...form}>
          <form className="w-full max-w-xs">
            <FormField
              control={control}
              name="agentId"
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <Label className="text-white">Selectionner un agent pour voir ses prestations</Label>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <FormControl>
                      <SelectTrigger className="h-11 bg-[#08110d] border-zinc-800 text-white focus:ring-emerald-500/30">
                        <SelectValue placeholder="Sélectionner un agent" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-[#0e1a15] border-zinc-800 text-white">
                      {loading && <SelectItem value="chargement" disabled>Chargement...</SelectItem>}
                      {!loading && agents.length === 0 && (
                        <div className="p-2 text-center">
                          <Button size="sm" variant="ghost" className="w-full text-xs">Ajouter un agent</Button>
                        </div>
                      )}
                      {!loading && agents.length > 0 && (
                        agents.map((a: Agent) => (
                          <SelectItem
                            key={a.id}
                            value={a.id}
                            className="focus:text-white"
                          >
                            {a.name}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-red-400 text-xs" />
                </FormItem>
              )}
            />
          </form>
        </Form>
      </div>

      {/* Vue Calendrier Dynamique */}
      {/* Note : si ton store de booking met à jour la variable 'booking', tu devrais peut-être passer services={booking} ici */}
      <ServicesCalendarView services={booking} />
      
    </div>
    
  );
}