"use client";

import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { BookingType } from "@/types/booking";
import * as z from "zod";
import { Button } from "../ui/button";
import { useAgentStore } from "@/store/useAgenteStore";
// ─── Schema Zod exporté (réutilisable dans le parent) ─────────────────────────

export const step1Schema = z.object({
  title: z.string().min(2, "Le nom du service doit avoir au moins 2 caractères"),
  description: z.string().min(2, "Donnez plus de détails"),
  price: z
    .string()
    .min(1, "Le prix est requis")
    .refine((v) => !isNaN(Number(v)) && Number(v) > 0, {
      message: "Le prix doit être un nombre positif",
    }),
  bookingType: z.enum([
    "CAPACITY_RECURRENT",
    "TIME_SLOT",
    "CAPACITY",
    "DATE_RANGE",
  ]),
  agentId: z.string().min(1, "Veuillez assigner un agent"),

});

export type Step1Values = z.infer<typeof step1Schema>;

// ─── Constants ────────────────────────────────────────────────────────────────

const BOOKING_OPTIONS: { value: BookingType; label: string; desc: string }[] = [
  {
    value: "CAPACITY_RECURRENT",
    label: "Cours Collectif Récurrent",
    desc: "Pilates, Yoga, Fitness — cours à capacité limitée récurrents",
  },
  {
    value: "TIME_SLOT",
    label: "Rendez-vous individuel",
    desc: "Coaching, Massage — rendez-vous en tête à tête",
  },
  {
    value: "CAPACITY",
    label: "Événement unique",
    desc: "Séminaire, Workshop — événement ponctuel",
  },
  {
    value: "DATE_RANGE",
    label: "Plage de Dates",
    desc: "Hébergement, Location de salle — sur une période",
  },
];

// ─── FieldLabel ───────────────────────────────────────────────────────────────

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <Label className="text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
      {children}
    </Label>
  );
}

// ─── Props ────────────────────────────────────────────────────────────────────

interface Step1Props {
  agents?: Array<{ id: string; name: string }>;
  loading?: boolean;
}

// ─── Component ────────────────────────────────────────────────────────────────

export const Step1 = ({ agents = []  , loading = false}: Step1Props) => {
  // On récupère le context du <Form> parent (react-hook-form)
  const { control, watch } = useFormContext<Step1Values>();
  const selectedType = watch("bookingType");
  const selectedOption = BOOKING_OPTIONS.find((o) => o.value === selectedType);
  const { agents: agentList } = useAgentStore();

  return (
    <div className="space-y-4">
      {/* Titre */}
      <FormField
        control={control}
        name="title"
        render={({ field }) => (
          <FormItem className="space-y-1.5">
            <FieldLabel>Nom du service / Cours</FieldLabel>
            <FormControl>
              <Input
                placeholder="Matwork Pilates Premium"
                className="h-11 bg-[#08110d] border-zinc-800 text-white placeholder:text-zinc-600 focus-visible:ring-emerald-500/30 focus-visible:border-emerald-500/50"
                {...field}
              />
            </FormControl>
            <FormMessage className="text-red-400 text-xs" />
          </FormItem>
        )}
      />

      {/* Description */}
      <FormField
        control={control}
        name="description"
        render={({ field }) => (
          <FormItem className="space-y-1.5">
            <FieldLabel>Description détaillée</FieldLabel>
            <FormControl>
              <Textarea
                placeholder="Décrivez le déroulement, les prérequis... (utile pour l'assistant IA)"
                className="bg-[#08110d] border-zinc-800 text-white placeholder:text-zinc-600 min-h-[100px] resize-none focus-visible:ring-emerald-500/30 focus-visible:border-emerald-500/50"
                {...field}
              />
            </FormControl>
            <FormMessage className="text-red-400 text-xs" />
          </FormItem>
        )}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Prix */}
        <FormField
          control={control}
          name="price"
          render={({ field }) => (
            <FormItem className="space-y-1.5 ">
              <FieldLabel>Prix de la séance (FCFA)</FieldLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    type="number"
                    placeholder="10 000"
                    className="h-11 pr-16 bg-[#08110d] border-zinc-800 text-white placeholder:text-zinc-600 focus-visible:ring-emerald-500/30 focus-visible:border-emerald-500/50"
                    {...field}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-zinc-600 pointer-events-none">
                    FCFA
                  </span>
                </div>
              </FormControl>
              <FormMessage className="text-red-400 text-xs" />
            </FormItem>
          )}
        />

        {/* Type de booking */}
        <FormField
          control={control}
          name="bookingType"
          render={({ field }) => (
            <FormItem className="space-y-1.5">
              <FieldLabel>Type de gestion du flux</FieldLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger className="h-11 bg-[#08110d] border-zinc-800 text-white focus:ring-emerald-500/30">
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-[#0e1a15] border-zinc-800 text-white">
                  {BOOKING_OPTIONS.map((o) => (
                    <SelectItem
                      key={o.value}
                      value={o.value}
                      className="focus:text-white"
                    >
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedOption && (
                <p className="text-[11px] text-zinc-600 pl-0.5">
                  {selectedOption.desc}
                </p>
              )}
              <FormMessage className="text-red-400 text-xs" />
            </FormItem>
          )}
        />
      </div>
        <FormField
            control={control}
            name="agentId"
            render={({ field }) => (
              <FormItem className="space-y-1.5">
                <FieldLabel>Agent assigné</FieldLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger className="h-11 bg-[#08110d] border-zinc-800 text-white focus:ring-emerald-500/30">
                      <SelectValue placeholder="Sélectionner un agent" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-[#0e1a15] border-zinc-800 text-white">
                    {loading && <SelectItem value="chargement">Selctionner un agent</SelectItem>}
                    {!loading && agentList.length === 0 && (
                      <Button>Ajouter un agent</Button>
                    )}
                    {!loading && agentList.length > 0 && (
                      agentList.map((agent) => (
                        <SelectItem
                          key={agent.id}
                          value={agent.id}
                          className=" focus:text-white"
                        >
                          {agent.name}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
                <FormMessage className="text-red-400 text-xs" />
              </FormItem>
            )}
          />
    </div>
  );
};