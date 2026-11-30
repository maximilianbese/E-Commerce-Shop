import { Dimensions } from './dimensions';

export interface ProductVariant {
  id: string;
  label: string;
  price: number | null;
  imageUrl?: string;
  dimensions?: Dimensions;
}
