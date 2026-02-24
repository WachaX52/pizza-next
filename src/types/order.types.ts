export interface OrderItem {
  pizza_name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  user_id: number;
  total: number;
  status: string;
  created_at: string;
  items: OrderItem[];
}

export interface CreateOrderRequest {
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
}

export interface CreateOrderResponse {
  success: boolean;
  orderId: number;
}

export interface GetOrdersResponse {
  orders: Order[];
}
