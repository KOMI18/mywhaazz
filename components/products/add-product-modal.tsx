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

export function AddProductModal() {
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
      const formData = new FormData();
      formData.append("name", values.name);
      // Conversion sécurisée en nombre pour votre base de données / API
      formData.append("price", Number(values.price).toString());
      formData.append("stock", Number(values.stock).toString());
      formData.append("category", values.category);
      formData.append("visualDescription", values.visualDescription);
      formData.append("agentId", values.agentId);
      
      if (values.imageUrl && values.imageUrl[0]) {
        formData.append("file", values.imageUrl[0]); 
      }

      console.log("FormData envoyé avec succès");
      
      setOpen(false);
      form.reset();
      setImagePreview(null);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { setOpen(v); if(!v) { form.reset(); setImagePreview(null); } }}>
      <DialogTrigger asChild>
        <Button className="bg-[#10b981] hover:bg-[#0da371] text-white">
          <Plus className="mr-2 h-4 w-4" /> Nouveau Produit
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto bg-[#181823] border-zinc-800 text-white">
        <DialogHeader>
          <DialogTitle>Ajouter au catalogue</DialogTitle>
          <DialogDescription className="text-zinc-500">
            Le produit sera immédiatement disponible pour l'agent sélectionné.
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
                    <Input className="bg-[#0f0f17] border-zinc-800 text-white" placeholder="Air Jordan 4" {...field} />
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
                      <Input type="number" className="bg-[#0f0f17] border-zinc-800 text-white" {...field} />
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
                      <Input type="number" className="bg-[#0f0f17] border-zinc-800 text-white" {...field} />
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
                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-zinc-800 rounded-xl cursor-pointer bg-[#0f0f17] hover:bg-zinc-900/50 transition-colors">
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
                        <div className="relative h-40 w-full border border-zinc-800 rounded-xl overflow-hidden bg-[#0f0f17]">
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
                  <FormLabel>Description visuelle (pour l'agent)</FormLabel>
                  <FormControl>
                    <Textarea 
                      className="bg-[#0f0f17] border-zinc-800 min-h-[80px] text-white" 
                      placeholder="Couleurs, matériaux, style..." 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="pt-2">
              <Button type="submit" disabled={loading} className="w-full bg-[#10b981] hover:bg-[#0da371] text-white">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Ajouter au catalogue"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
