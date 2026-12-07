import { computed, inject, Service, signal } from '@angular/core';
import { Session } from '@supabase/supabase-js';
import { SupabaseService } from '../supabase/supabase-service';

@Service()
export class AuthService {
  private readonly supabase = inject(SupabaseService);
  private readonly session = signal<Session | null>(null);

  readonly isAdmin = computed(() => this.session()?.user.app_metadata['role'] === 'admin');
  readonly ready: Promise<void>;

  constructor() {
    this.ready = this.supabase.client.auth
      .getSession()
      .then(({ data }) => this.session.set(data.session));

    this.supabase.client.auth.onAuthStateChange((_event, session) => this.session.set(session));
  }

  async signIn(email: string, password: string): Promise<boolean> {
    const { error } = await this.supabase.client.auth.signInWithPassword({ email, password });
    return !error;
  }

  async signOut(): Promise<void> {
    await this.supabase.client.auth.signOut();
  }
}
