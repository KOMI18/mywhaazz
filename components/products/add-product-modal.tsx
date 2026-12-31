"use client";

import { useState, ChangeEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Plus, Loader2, Upload, X } from "lucide-react";
import { productSchema } from "@/lib/validations/product"; // On importe uniquement le schéma
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { WriteHelp } from "@/components/agents/write-help";
import { button } from "@/components/dashboard/ui";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ProductService } from "@/services/produit.service";
import { apiErrorMessage } from "@/lib/api";
import { toast } from "sonner";

export function AddProductModal({ onCreated }: { onCreated?: () => void }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Utilisation directe de z.infer<typeof productSchema> comme dans AddAgentModal
  const form = useForm<z.infer<typeof productSchema>>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      price: "",
      stock: "0",
      category: "Général",
      imageUrl: "",
      visualDescription: "",
      agentId: "agent-1",
    },
  });

  async function onSubmit(values: z.infer<typeof productSchema>) {
    setLoading(true);
    try {
      await ProductService.create(values);

      toast.success("Produit ajouté avec succès !");
      onCreated?.();
      
      setOpen(false);
      form.reset();
      setImagePreview(null);
    } catch (error) {
      console.error(error);
      toast.error(apiErrorMessage(error, "Impossible d'ajouter le produit."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { setOpen(v); if(!v) { form.reset(); setImagePreview(null); } }}>
      <DialogTrigger asChild>
        <button type="button" className={button.primary}><Plus className="size-4" aria-hidden="true" /> Ajouter un produit</button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto bg-[#12201a] border-zinc-800 text-white">
        <DialogHeader>
          <DialogTitle>Ajouter au catalogue</DialogTitle>
          <DialogDescription className="text-zinc-500">
            Vos agents pourront le proposer tout de suite.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
            
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nom du produit</FormLabel>
                  <FormControl>
                    <Input className="bg-[#0a1511] border-zinc-800 text-white" placeholder="Air Jordan 4" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Prix (FCFA)</FormLabel>
                    <FormControl>
                      <Input type="number" className="bg-[#0a1511] border-zinc-800 text-white" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="stock"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Stock initial</FormLabel>
                    <FormControl>
                      <Input type="number" className="bg-[#0a1511] border-zinc-800 text-white" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field: { onChange, value, ...rest } }) => (
                <FormItem>
                  <FormLabel>Image du produit</FormLabel>
                  <FormControl>
                    <div className="space-y-2">
                      {!imagePreview ? (
                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-zinc-800 rounded-xl cursor-pointer bg-[#0a1511] hover:bg-zinc-900/50 transition-colors">
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="h-8 w-8 text-zinc-500 mb-2" />
                            <p className="text-sm text-zinc-400">Cliquez pour téléverser une image</p>
                          </div>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            {...rest}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              const files = e.target.files;
                              if (files && files[0]) {
                                onChange(files);
                                setImagePreview(URL.createObjectURL(files[0]));
                              }
                            }}
                          />
                        </label>
                      ) : (
                        <div className="relative h-40 w-full border border-zinc-800 rounded-xl overflow-hidden bg-[#0a1511]">
                          <img 
                            src={imagePreview} 
                            alt="Preview" 
                            className="w-full h-full object-contain"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setImagePreview(null);
                              onChange("");
                            }}
                            className="absolute top-2 right-2 p-1.5 bg-red-500/80 hover:bg-red-600 rounded-full text-white transition-colors"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="visualDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description (pour l&apos;agent)</FormLabel>
                  <FormControl>
                    <Textarea 
                      className="bg-[#0a1511] border-zinc-800 min-h-[80px] text-white" 
                      placeholder="Couleurs, matière, tailles, usage…" 
                      {...field} 
                    />
                  </FormControl>
                  <WriteHelp kind="product" context={() => ({ product: form.getValues("name"), current: field.value })} onApply={(text) => form.setValue("visualDescription", text, { shouldValidate: true })} />
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="pt-2">
              <Button type="submit" disabled={loading} className="w-full bg-[#1a9465] hover:bg-[#17805a] text-white">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Ajouter au catalogue"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
