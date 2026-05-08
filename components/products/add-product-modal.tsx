"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Plus, Loader2, ImageIcon } from "lucide-react";
import { productSchema, type ProductFormValues } from "@/lib/validations/product";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function AddProductModal() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

const form = useForm<ProductFormValues>({
    // resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      price: 0,
      stock: 0,
      category: "",
      imageUrl: "",
      visualDescription: "",
      agentId: "",
    },
  });
  async function onSubmit(values: z.infer<typeof productSchema>) {
    setLoading(true);
    try {
      console.log("Produit à créer:", values);
      // Appel API vers ton backend Prisma ici
      setOpen(false);
      form.reset();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-[#10b981] hover:bg-[#0da371] text-white">
          <Plus className="mr-2 h-4 w-4" /> Nouveau Produit
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] bg-[#181823] border-zinc-800 text-white">
        <DialogHeader>
          <DialogTitle>Ajouter au catalogue</DialogTitle>
          <DialogDescription className="text-zinc-500">
            Le produit sera immédiatement disponible pour l'agent sélectionné.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form 
          onSubmit={form.handleSubmit(onSubmit)} 
          className="space-y-4 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                // control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nom du produit</FormLabel>
                    <FormControl>
                      <Input className="bg-[#0f0f17] border-zinc-800" placeholder="Air Jordan 4" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                // control={form.control}
                name="agentId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Assigner à l'agent</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-[#0f0f17] border-zinc-800">
                          <SelectValue placeholder="Choisir un agent" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-[#181823] border-zinc-800 text-white">
                        <SelectItem value="agent-1">Vendeur Douala</SelectItem>
                        <SelectItem value="agent-2">Vendeur Yaoundé</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                // control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Prix (FCFA)</FormLabel>
                    <FormControl>
                      <Input type="number" className="bg-[#0f0f17] border-zinc-800" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                // control={form.control}
                name="stock"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Stock initial</FormLabel>
                    <FormControl>
                      <Input type="number" className="bg-[#0f0f17] border-zinc-800" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
            //   control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>URL de l'image</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                      <Input className="bg-[#0f0f17] border-zinc-800 pl-10" placeholder="https://..." {...field} />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
            //   control={form.control}
              name="visualDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description visuelle (pour l'IA)</FormLabel>
                  <FormControl>
                    <Textarea 
                      className="bg-[#0f0f17] border-zinc-800 min-h-[80px]" 
                      placeholder="Décris le produit comme si tu le voyais : couleurs, matériaux, style..." 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="pt-4">
              <Button type="submit" disabled={loading} className="w-full bg-[#10b981] hover:bg-[#0da371]">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Ajouter au catalogue"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}