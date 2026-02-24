export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  type?: 'pizza' | 'drink';
  discount?: number; // Discount percentage (0-100)
}
