import { Component, inject, input } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { LoadingService } from './loading.service';

@Component({
  selector: 'app-loading',
  standalone: true,
  imports: [MatProgressBarModule],
  templateUrl: './loading.html',
  styleUrl: './loading.css',
})
export class Loading {
  private readonly loading = inject(LoadingService);
  readonly isLoading = this.loading.isLoading;
  readonly message = input('Loading...');
}
