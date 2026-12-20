export interface ShippingOption {
  id: 'standard' | 'pickup';
  label: string;
  description: string;
  price: number;
}
