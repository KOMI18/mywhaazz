import * as z from "zod";

export const productSchema = z.object({
  name: z.string().min(2, "Nom trop court"),
  price: z.string().min(1, "Le prix est requis"), // Géré en string pour HTML input
  stock: z.string().min(1, "Le stock est requis"), // Géré en string pour HTML input
  category: z.string().min(1, "La catégorie est requise"),
  imageUrl: z.any(), // Acceptation du FileList ou File natif
  visualDescription: z.string().min(10, "Donnez plus de détails pour l'IA"),
  agentId: z.string().min(1, "Veuillez assigner un agent"),
});
