import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found-page">
      <div class="not-found-content">
        <div class="not-found-icon"><i class="fas fa-heartbeat"></i></div>
        <h1 class="not-found-code">404</h1>
        <h2 class="not-found-title">Page Not Found</h2>
        <p class="not-found-msg">The page you're looking for doesn't exist or you don't have permission to view it.</p>
        <div class="not-found-actions">
          <a routerLink="/" class="btn btn-primary btn-lg">
            <i class="fas fa-home"></i> Go Home
          </a>
          <a routerLink="/doctors" class="btn btn-outline-primary btn-lg">
            <i class="fas fa-user-md"></i> Browse Doctors
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .not-found-page {
      min-height: calc(100vh - 140px);
      display: flex; align-items: center; justify-content: center;
      padding: 40px 20px; background: var(--bg);
    }
    .not-found-content {
      text-align: center; max-width: 500px;
    }
    .not-found-icon {
      width: 80px; height: 80px; background: var(--primary-light);
      border-radius: 50%; display: flex; align-items: center; justify-content: center;
      margin: 0 auto 24px; font-size: 2rem; color: var(--primary);
      animation: pulse 2s ease-in-out infinite;
    }
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.08); }
    }
    .not-found-code {
      font-size: 6rem; font-weight: 800; color: var(--primary-mid);
      line-height: 1; margin-bottom: 8px;
    }
    .not-found-title {
      font-size: 1.8rem; font-weight: 700; color: var(--text-dark); margin-bottom: 12px;
    }
    .not-found-msg {
      color: var(--text-light); font-size: 1rem; margin-bottom: 32px; line-height: 1.6;
    }
    .not-found-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
  `]
})
export class NotFoundComponent {}
