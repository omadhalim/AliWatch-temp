export interface CartItem {
  _id: string;
  quantity: number;
  name: string;
  brand?: string;
  price: number;
  image: string;
}
