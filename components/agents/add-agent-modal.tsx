"use client";

import { WriteHelp } from "@/components/agents/write-help";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Plus, Loader2 } from "lucide-react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { AgentService } from "@/services/agent.service"; // Import du service
import { Textarea } from "../ui/textarea";
import { button } from "@/components/dashboard/ui";

const formSchema = z.object({
  name: z.string().min(2, "Le nom doit avoir au moins 2 caractères"),
  systemPrompt: z.string().optional(),
  businessName: z.string().min(2, "Le nom de l'entreprise est requis"),
  domain: z.string().min(2, "Veuillez préciser votre domaine (ex: Restauration)"),
  businessGoal: z.string().min(10, "Décrivez l'objectif de l'IA"),
  paymentInfo: z.string().max(200, "200 caractères maximum").optional(),
});

interface AddAgentModalProps {
  onSuccess: () => void; // Pour rafraîchir la liste
}

export function AddAgentModal({ onSuccess }: AddAgentModalProps) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      systemPrompt: "Tu es un assistant de vente expert sur WhatsApp...",
      businessName: "",
      domain: "",
      businessGoal: "",
      paymentInfo: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      // APPEL AU BACKEND
      await AgentService.create(values);
      
      toast.success("Agent créé avec succès !");
      setOpen(false);
      form.reset();
      onSuccess(); 
    } catch (error: any) {
      const message = error.response?.data?.error || "Erreur lors de la création";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button type="button" className={button.primary}><Plus className="size-4" aria-hidden="true" /> Nouvel agent</button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-[#12201a] border-zinc-800 text-white">
        <DialogHeader>
          <DialogTitle className="text-emerald-400 text-xl">Créer un nouvel agent</DialogTitle>
          <DialogDescription className="text-zinc-400">
            Vous relierez son numéro WhatsApp juste après.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-zinc-300">Nom de l'agent</FormLabel>
                  <FormControl>
                    <Input 
                      className="bg-[#0a1511] border-zinc-800 text-white focus:border-primary/50" 
                      placeholder="Ex: Vendeur Douala" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
            <FormField
                control={form.control}
                name="businessName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nom de l'entreprise</FormLabel>
                      <FormControl>
                        <Input className="bg-[#0a1511] border-zinc-800 text-white focus:border-primary/50"
                                placeholder="Ex: Hôtel Splendid"
                          {...field} 
                          />
                      </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="domain"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Domaine d'activité</FormLabel>
                    <FormControl>
                        <Input 
                          className="bg-[#0a1511] border-zinc-800 text-white focus:border-primary/50" 
                          placeholder="Ex: Hôtellerie de luxe" 
                          {...field} 
                        />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="businessGoal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Objectif de l'agent</FormLabel>
                    <FormControl>
                     <Textarea className="bg-[#0a1511] border-zinc-800 text-white focus:border-primary/50" placeholder="Ex: Aider les clients à réserver une chambre..." {...field} />
                    </FormControl>
                    <WriteHelp kind="goal" context={() => ({ ...form.getValues(), current: field.value })} onApply={(text) => form.setValue("businessGoal", text, { shouldValidate: true })} />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="paymentInfo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Numéro de paiement (facultatif)</FormLabel>
                    <FormControl>
                      <Input
                        className="bg-[#0a1511] border-zinc-800 text-white focus:border-primary/50"
                        placeholder="Ex: Orange Money 6XX XX XX XX (Nom du compte)"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />
            <DialogFooter>
              <Button 
                type="button" 
                variant="ghost" 
                onClick={() => setOpen(false)}
                disabled={isLoading}
                className="text-zinc-400 hover:text-white"
              >
                Annuler
              </Button>
              <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90 min-w-[120px]">
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Confirmer"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}