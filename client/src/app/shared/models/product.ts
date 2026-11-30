import { Category } from './category';
import { Dimensions } from './dimensions';
import { ProductVariant } from './product-variant';

export interface Product {
  id: string;
  name: string;
  price: number | null;
  imageUrl: string;
  images?: string[];
  category: Category;
  dimensions?: Dimensions;
  variants?: ProductVariant[];
}
