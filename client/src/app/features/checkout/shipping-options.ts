import { ShippingOption } from '../../shared/models/shipping-option';

// Placeholder values: the client still has to confirm prices and options.
export const SHIPPING_OPTIONS: ShippingOption[] = [
  { id: 'standard', label: 'Standardversand', description: '2–4 Werktage', price: 4.9 },
  { id: 'pickup', label: 'Abholung in Lübbecke', description: 'Nach Absprache', price: 0 },
];
