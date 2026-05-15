"use client";

import { useEffect, useState } from "react";
import { Search, Filter, Package, DollarSign, MoreVertical, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AddProductModal } from "@/components/products/add-product-modal";
import { Product } from "@/types/product";
import { toast } from "sonner";
import { ProductService } from "@/services/produit.service";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState({ totalProducts: 0, stockValue: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchCatalog = async () => {
    try {
      setLoading(true);
      const data = await ProductService.getAll();
      setProducts(data.products);
      setStats(data.stats);
    } catch (error) {
      console.error(error);
      toast.error("Impossible de charger les produits du catalogue.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCatalog();
  }, []);

  // Filtrage local en temps réel par le nom du produit
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary">Catalogue Produits</h1>
          <p className="text-zinc-500 text-sm">Gérez les articles de votre catalogue de vente.</p>
        </div>
        {/* Rafraîchissement automatique après l'ajout d'un produit */}
        <AddProductModal  />
      </div>

      {/* Cartes de Statistiques Épurées */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-[#181823] border-zinc-800">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-[#10b981]/10 rounded-lg">
                <Package className="h-5 w-5 text-[#10b981]" />
              </div>
              <div>
                <p className="text-sm text-zinc-500">Total Produits</p>
                <p className="text-2xl font-bold text-white">
                  {loading ? "..." : stats.totalProducts}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-[#181823] border-zinc-800">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-orange-500/10 rounded-lg">
                <DollarSign className="h-5 w-5 text-orange-500" />
              </div>
              <div>
                <p className="text-sm text-zinc-500">Valeur totale du stock</p>
                <p className="text-2xl font-bold text-white">
                  {loading ? "..." : `${stats.stockValue.toLocaleString('fr-FR')} FCFA`}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Barre de Recherche */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <Input 
            placeholder="Rechercher un produit par nom..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-[#181823] border-zinc-800 text-zinc-300 focus-visible:ring-[#10b981]"
          />
        </div>
        <Button variant="outline" className="border-zinc-800 text-zinc-400">
          <Filter className="mr-2 h-4 w-4" /> Filtres
        </Button>
      </div>

      {/* Table des Produits Restructurée */}
      <Card className="bg-[#181823] border-zinc-800 overflow-hidden">
        <Table>
          <TableHeader className="bg-[#0f0f17]">
            <TableRow className="border-zinc-800 hover:bg-transparent">
              <TableHead className="text-zinc-400 w-16">Image</TableHead>
              <TableHead className="text-zinc-400">Nom du produit</TableHead>
              <TableHead className="text-zinc-400">Catégorie</TableHead>
              <TableHead className="text-zinc-400">Prix unitaire</TableHead>
              <TableHead className="text-zinc-400">Stock restant</TableHead>
              <TableHead className="text-zinc-400 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-zinc-500">
                  <div className="flex items-center justify-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin text-primary" />
                    Chargement du catalogue...
                  </div>
                </TableCell>
              </TableRow>
            ) : filteredProducts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-zinc-500">
                  Aucun produit trouvé.
                </TableCell>
              </TableRow>
            ) : (
              filteredProducts.map((product) => (
                <TableRow key={product.id} className="border-zinc-800 hover:bg-zinc-900/50">
                  <TableCell className="py-2">
                    <div className="h-10 w-10 rounded-lg overflow-hidden border border-zinc-800 bg-zinc-900 flex items-center justify-center">
                      <img 
                        src={product.imageUrl} 
                        alt={product.name} 
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "https://placehold.co";
                        }}
                      />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-white">{product.name}</TableCell>
                  <TableCell className="text-zinc-400">{product.category}</TableCell>
                  <TableCell className="text-zinc-300">
                    {product.price.toLocaleString('fr-FR')} FCFA
                  </TableCell>
                  <TableCell>
                    <span className={product.stock > 0 ? "text-[#10b981] font-bold" : "text-red-400 font-bold"}>
                      {product.stock}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-white">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
