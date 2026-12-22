export interface ProductVariant {
  id: string;
  label: string;       // Ej: "Chica 50x70"
  price: number;       // Ej: 600
  promoLabel?: string; // Ej: "2 x $1.000"
  pairPrice?: number;  // Ej: 1000 (precio por cada 2 unidades)
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  size: string;
  image: string;
  description?: string;
  promoLabel?: string;
  pairPrice?: number;
  variants?: ProductVariant[];
}


export interface CartItem {
  cartKey: string; // Identificador único (ej: "2-chica") para no mezclar tamaños en el carrito
  id: number;
  name: string;
  price: number;
  category: string;
  size: string;
  image: string;
  quantity: number;
  promoLabel?: string;
  pairPrice?: number;
}

export type PaymentMethod = 'Transferencia' | 'Efectivo';
