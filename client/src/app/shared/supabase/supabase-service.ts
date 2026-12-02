import { Service } from '@angular/core';
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from './supabase.config';

@Service()
export class SupabaseService {
  readonly client = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
}
