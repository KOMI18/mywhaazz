export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  price: number;
  product: {
    name: string;
  };
}

export interface Order {
  id: string;
  customerPhone: string;
  totalAmount: number;
  status: 'PENDING' | 'PAID' | 'SHIPPED' | 'CANCELLED';
  paidOnlineAt?: string | null;
  location: string;
  customer_name: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}
