"use client";

import { useState } from "react";
import { Loader2, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { WriteHelp } from "@/components/agents/write-help";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { apiErrorMessage } from "@/lib/api";
import { ProductService } from "@/services/produit.service";
import { Product } from "@/types/product";

export function ProductActions({ product, onChanged }: { product: Product; onChanged: () => void }) {
  const [mode, setMode] = useState<"edit" | "delete" | null>(null);
  const [loading, setLoading] = useState(false);
  const [description, setDescription] = useState("");

  const run = async (action: () => Promise<unknown>, success: string) => {
    setLoading(true);
    try {
      await action();
      toast.success(success);
      setMode(null);
      onChanged();
    } catch (error) {
      toast.error(apiErrorMessage(error, "L'opération a échoué."));
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    run(
      () =>
        ProductService.update(product.id, {
          name: String(form.get("name")),
          category: String(form.get("category")),
          price: Number(form.get("price")),
          stock: Number(form.get("stock")),
          visualDescription: description.trim(),
        }),
      "Produit mis à jour."
    );
  };

  const fields = [
    { name: "name", label: "Nom du produit", type: "text", value: product.name },
    { name: "category", label: "Catégorie", type: "text", value: product.category ?? "" },
    { name: "price", label: "Prix (FCFA)", type: "number", value: product.price },
    { name: "stock", label: "Stock", type: "number", value: product.stock },
  ];

  return (
    <>
      <Button variant="ghost" size="icon" aria-label={`Modifier ${product.name}`} onClick={() => { setDescription(product.visualDescription ?? ""); setMode("edit"); }} className="text-zinc-500 hover:text-white">
        <Pencil className="h-4 w-4" />
      </Button>
      <Button variant="ghost" size="icon" aria-label={`Supprimer ${product.name}`} onClick={() => setMode("delete")} className="text-zinc-500 hover:text-red-400">
        <Trash2 className="h-4 w-4" />
      </Button>

      <Dialog open={mode !== null} onOpenChange={(open) => !open && setMode(null)}>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto bg-[#12201a] border-zinc-800 text-white">
          <DialogHeader>
            <DialogTitle>{mode === "delete" ? "Supprimer ce produit ?" : "Modifier le produit"}</DialogTitle>
            <DialogDescription className="text-zinc-500">
              {mode === "delete" ? `« ${product.name} » sera retiré définitivement du catalogue.` : product.name}
            </DialogDescription>
          </DialogHeader>

          {mode === "delete" ? (
            <Button
              variant="destructive"
              disabled={loading}
              onClick={() => run(() => ProductService.delete(product.id), "Produit supprimé.")}
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Supprimer"}
            </Button>
          ) : (
            <form onSubmit={handleEdit} className="space-y-4 text-left">
              {fields.map((f) => (
                <div key={f.name} className="space-y-1.5">
                  <Label htmlFor={`product-${f.name}`}>{f.label}</Label>
                  <Input
                    id={`product-${f.name}`}
                    name={f.name}
                    type={f.type}
                    min={f.type === "number" ? 0 : undefined}
                    step={f.type === "number" ? 1 : undefined}
                    defaultValue={f.value}
                    required={f.name !== "category"}
                    className="bg-[#0a1511] border-zinc-800 text-white"
                  />
                </div>
              ))}
              <div>
                <Label htmlFor="product-description" className="mb-1.5">Description (pour l&apos;agent)</Label>
                <Textarea id="product-description" rows={4} value={description} onChange={(e) => setDescription(e.target.value)} className="bg-[#0a1511] border-zinc-800 text-white" />
                <WriteHelp kind="product" context={() => ({ product: product.name, current: description })} onApply={setDescription} />
              </div>
              <Button type="submit" disabled={loading} className="w-full bg-[#1a9465] hover:bg-[#17805a] text-white">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Enregistrer"}
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
