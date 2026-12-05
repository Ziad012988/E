export interface CartProduct {
  _id: string;
  title: string;
  imageCover: string;
  quantity: number; // المخزون المتاح
  category?: { _id: string; name: string };
}

export interface CartItem {
  _id: string;
  count: number;
  price: number;
  product: CartProduct;
}

export interface CartResponse {
  numOfCartItems: number;
  cartId: string;
  data: {
    _id: string;
    products: CartItem[];
    totalCartPrice: number;
  };
}