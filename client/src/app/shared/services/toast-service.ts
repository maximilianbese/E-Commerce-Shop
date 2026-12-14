import { Service, signal } from '@angular/core';

const DURATION_MS = 2500;

@Service()
export class ToastService {
  readonly message = signal<string | null>(null);
  private timeoutId?: ReturnType<typeof setTimeout>;

  show(text: string): void {
    clearTimeout(this.timeoutId);
    this.message.set(text);
    this.timeoutId = setTimeout(() => this.message.set(null), DURATION_MS);
  }
}
