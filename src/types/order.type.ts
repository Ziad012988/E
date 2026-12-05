export interface ShippingAddress {
  details: string;
  phone: string;
  city: string;
}

export interface OrderItem {
  _id: string;
  count: number;
  price: number;
  product: { _id: string; title: string; imageCover: string };
}

export interface Order {
  _id: string;
  id: number; // رقم الأوردر اللي بيظهر (# 12011)
  cartItems: OrderItem[];
  shippingAddress?: ShippingAddress;
  shippingPrice: number;
  taxPrice: number;
  totalOrderPrice: number;
  paymentMethodType: "cash" | "card";
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
}

export interface SavedAddress extends ShippingAddress {
  _id: string;
  name: string;
}