import api from '@/lib/api';
import { Product, CreateProductDTO, ProductsResponse } from "@/types/product";

export const ProductService = {
  
   getAll: async (): Promise<ProductsResponse> => {
    const { data } = await api.get<ProductsResponse>("/products");
    return data;
  },
    

  getOne: async (productId: string): Promise<Product> => {
    const { data } = await api.get<Product>(`/products/${productId}`);
    return data;
  },

  create: async (productData: CreateProductDTO): Promise<Product> => {
    const formData = new FormData();
    
    // Remplissage du FormData avec vos variables locales
    formData.append("name", productData.name);
    formData.append("price", productData.price);
    formData.append("stock", productData.stock);
    formData.append("category", productData.category);
    formData.append("description", productData.visualDescription);
    // Extraction du fichier physique pour la clé attendue par multer ('image')
    if (productData.imageUrl && productData.imageUrl.length > 0) {
      formData.append("image", productData.imageUrl[0]);
    }

    // Envoi via l'instance 'api' configurée avec le header Multipart
    const { data } = await api.post<Product>("/products/create", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return data;
  },

  update: async (productId: string, updateData: Partial<Product>): Promise<Product> => {
    const { data } = await api.put<Product>(`/products/${productId}`, updateData);
    return data;
  },

  delete: async (productId: string): Promise<void> => {
    await api.delete(`/products/delete/${productId}`);
  },
};
