import { inject, resource, Service } from '@angular/core';
import { SupabaseService } from '../supabase/supabase-service';
import { ProductRow, toProduct } from '../supabase/product-row';

@Service()
export class ProductService {
  private readonly supabase = inject(SupabaseService);

  readonly products = resource({
    loader: async () => {
      const { data, error } = await this.supabase.client
        .from('products')
        .select('*')
        .order('position');

      if (error) {
        throw error;
      }
      return (data as ProductRow[]).map(toProduct);
    },
  });
}
