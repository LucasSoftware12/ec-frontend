export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED' | 'PAID' | 'FAILED';

export interface OrderItem {
  id: string;
  orderId: string;
  sku: string;
  name: string;
  image?: string;
  unitPrice: number;
  quantity: number;
  total: number;
}

export interface Order {
  id: string;
  userId: string;
  subtotal: number;
  discountTotal: number;
  shippingTotal: number;
  taxTotal: number;
  total: number;
  currency: string;
  status: OrderStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

export interface OrderParams {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
}

export interface OrderResponse {
  orders: Order[];
  total: number;
  page: number;
  lastPage: number;
}
