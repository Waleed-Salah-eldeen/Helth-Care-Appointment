import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-brand">
          <div class="brand-icon"><i class="fas fa-heartbeat"></i></div>
          <span>HealthCare</span>
        </div>
        <p class="footer-text">Quality healthcare at your fingertips.</p>
        <div class="footer-links">
          <a routerLink="/">Home</a>
          <a routerLink="/doctors">Doctors</a>
          <a routerLink="/login">Login</a>
        </div>
        <p class="footer-copy">&copy; 2026 HealthCare. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: var(--text-dark);
      color: #aaa;
      padding: 32px 20px;
      text-align: center;
      margin-top: auto;
    }
    .footer-content { max-width: 600px; margin: 0 auto; }
    .footer-brand {
      display: flex; align-items: center; justify-content: center; gap: 8px;
      margin-bottom: 8px;
      .brand-icon {
        width: 32px; height: 32px; background: var(--primary); border-radius: 8px;
        display: flex; align-items: center; justify-content: center; color: #fff;
      }
      span { font-size: 1.1rem; font-weight: 700; color: #fff; }
    }
    .footer-text { font-size: 0.85rem; margin-bottom: 16px; }
    .footer-links {
      display: flex; gap: 20px; justify-content: center; margin-bottom: 16px;
      a { color: #aaa; font-size: 0.85rem; text-decoration: none;
        &:hover { color: var(--primary); }
      }
    }
    .footer-copy { font-size: 0.78rem; }
  `]
})
export class FooterComponent {}
