"use client";

import { useCallback, useEffect, useState } from "react";
import { Package, Search } from "lucide-react";
import { Empty, field, Loading, PageHeader, panel, Pill } from "@/components/dashboard/ui";
import { AddProductModal } from "@/components/products/add-product-modal";
import { ProductActions } from "@/components/products/product-actions";
import { formatMoney, formatNumber, LOW_STOCK } from "@/lib/dashboard";
import { cn } from "@/lib/utils";
import { ProductService } from "@/services/produit.service";
import { Product } from "@/types/product";

export default function ProductsPage() {
  const [data, setData] = useState<{ products: Product[]; stats: { totalProducts: number; stockValue: number } } | null>(null);
  const [failed, setFailed] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("");

  const load = useCallback(() => {
    ProductService.getAll().then((d) => { setData(d); setFailed(false); }).catch(() => setFailed(true));
  }, []);
  useEffect(load, [load]);

  const products = data?.products ?? [];
  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, "fr"));
  const shown = products.filter((p) =>
    p.name.toLowerCase().includes(search.trim().toLowerCase()) &&
    (!category || p.category === category) &&
    (!stock || (stock === "out" ? p.stock === 0 : p.stock > 0 && p.stock <= LOW_STOCK))
  );

  return (
    <div className="space-y-6 pb-10">
      <PageHeader title="Catalogue" intro={data ? `${formatNumber(data.stats.totalProducts)} produit${data.stats.totalProducts > 1 ? "s" : ""}, ${formatMoney(data.stats.stockValue)} de stock` : "Vos agents répondent à partir de cette liste."}>
        <AddProductModal onCreated={load} />
      </PageHeader>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-[1fr_auto_auto]">
        <div className="relative col-span-2 md:col-span-1">
          <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
          <input type="search" aria-label="Rechercher un produit" placeholder="Rechercher un produit" value={search} onChange={(e) => setSearch(e.target.value)} className={cn(field, "h-12 pl-10")} />
        </div>
        <select aria-label="Catégorie" value={category} onChange={(e) => setCategory(e.target.value)} className={cn(field, "h-12")}>
          <option value="">Toutes les catégories</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select aria-label="Stock" value={stock} onChange={(e) => setStock(e.target.value)} className={cn(field, "h-12")}>
          <option value="">Tout le stock</option>
          <option value="low">Bientôt épuisé</option>
          <option value="out">Épuisé</option>
        </select>
      </div>
      {failed ? <Empty title="Impossible de charger le catalogue">Actualisez la page dans un instant.</Empty>
        : !data ? <Loading label="Chargement du catalogue" />
        : shown.length === 0 ? <Empty title={products.length ? "Aucun produit trouvé" : "Votre catalogue est vide"}>{products.length ? "Modifiez la recherche ou les filtres." : "Ajoutez vos articles avec leur prix et leur stock : l'agent s'en sert pour répondre."}</Empty>
        : (
          <ul className={cn(panel, "divide-y divide-white/10 py-1 sm:py-1")}>
            {shown.map((p) => (
              <li key={p.id} className="flex items-center gap-4 py-4">
                <div className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-white/5">
                  {p.imageUrl
                    // eslint-disable-next-line @next/next/no-img-element -- photos hébergées par l'API, domaine variable
                    ? <img src={p.imageUrl} alt="" loading="lazy" className="size-full object-cover" />
                    : <Package className="size-5 text-zinc-500" aria-hidden="true" />}
                </div>
                <div className="min-w-0 flex-1 sm:grid sm:grid-cols-[1.6fr_1fr_1fr] sm:items-center sm:gap-4">
                  <div className="min-w-0"><p data-testid="produit" className="break-words font-semibold text-white">{p.name}</p><p className="truncate text-[15px] text-zinc-400">{p.category}</p></div>
                  <p className="tabular-nums text-white">{formatMoney(p.price)}</p>
                  <div className="mt-1.5 sm:mt-0"><Pill tone={p.stock === 0 ? "bad" : p.stock <= LOW_STOCK ? "wait" : "good"}>{p.stock === 0 ? "Épuisé" : `${formatNumber(p.stock)} en stock`}</Pill></div>
                </div>
                <div className="flex shrink-0 flex-col sm:flex-row"><ProductActions product={p} onChanged={load} /></div>
              </li>
            ))}
          </ul>
        )}
    </div>
  );
}
