import api from '@/lib/api';
import { Order } from "@/types/order";

export const OrderService = {
  getAll: async (): Promise<Order[]> => {
    const { data } = await api.get<Order[]>("/orders"); 
    return data;
  }
};
