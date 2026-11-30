import { Product } from './product';
import { ProductVariant } from './product-variant';

export interface CartItem {
  product: Product;
  variant?: ProductVariant;
  quantity: number;
}
