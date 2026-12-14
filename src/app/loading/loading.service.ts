import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  readonly isLoading = signal(false);
  private pendingRequests = 0;

  start(): void {
    this.pendingRequests += 1;
    this.isLoading.set(true);
  }

  stop(): void {
    this.pendingRequests = Math.max(0, this.pendingRequests - 1);
    this.isLoading.set(this.pendingRequests > 0);
  }
}
