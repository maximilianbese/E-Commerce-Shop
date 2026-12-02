import { Category } from '../models/category';
import { Dimensions } from '../models/dimensions';
import { Product } from '../models/product';
import { ProductVariant } from '../models/product-variant';

export interface ProductRow {
  id: string;
  name: string;
  price: number | null;
  image_url: string;
  images: string[] | null;
  category: Category;
  dimensions: Dimensions | null;
  variants: ProductVariant[] | null;
}

export function toProduct(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    price: row.price,
    imageUrl: row.image_url,
    images: row.images ?? undefined,
    category: row.category,
    dimensions: row.dimensions ?? undefined,
    variants: row.variants ?? undefined,
  };
}
