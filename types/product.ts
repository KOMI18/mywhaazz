export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  imageUrl: string;
  visualDescription: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductDTO {
  name: string;
  price: string;
  stock: string;
  category: string;
  visualDescription: string;
  imageUrl: FileList | any; 
}
export interface ProductsResponse {
  products: Product[];
  stats: {
    totalProducts: number;
    stockValue: number;
  };
}
