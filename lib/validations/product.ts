import * as z from "zod";

export const productSchema = z.object({
  name: z.string().min(2, "Nom trop court"),
  // On utilise z.number() directement
  price: z.number().min(1, "Le prix est requis"),
  stock: z.number().min(0).default(0),
  category: z.string().optional(),
  imageUrl: z.string().url("URL invalide").or(z.literal("")),
  visualDescription: z.string().min(10, "Donnez plus de détails pour l'IA"),
  agentId: z.string().min(1, "Veuillez assigner un agent"),
});

export type ProductFormValues = z.infer<typeof productSchema>;