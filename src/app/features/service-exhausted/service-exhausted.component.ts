import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-service-exhausted',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="exhausted-container">
      <div class="exhausted-card">
        <!-- Top branding & status pill -->
        <div class="card-header">
          <div class="brand">
            <img src="assets/signal-logo.png" class="brand__logo" alt="Signal" />
            <span class="brand__text">SIGNAL</span>
          </div>
          <div class="status-pill">
            <span class="pulse-dot"></span>
            <span class="status-pill__text">FREE-TIER ALLOCATION EXHAUSTED</span>
          </div>
        </div>

        <h1 class="headline">Cloud Quota Reached — Sandbox Mode Active</h1>
        <p class="subtitle">
          Live cloud infrastructure quotas on upstream hosting and third-party APIs have been reached. 
          To provide an uninterrupted evaluation experience, the platform is currently operating in 
          <strong>Simulated Sandbox Mode</strong>.
        </p>

        <!-- Technical Disclosure Grid -->
        <div class="disclosure-box">
          <div class="disclosure-item">
            <div class="disclosure-item__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
            </div>
            <div class="disclosure-item__content">
              <h4>Synthetic Message Ingestion</h4>
              <p>
                Incoming emails, Google Calendar invites, and Slack communications are served from high-fidelity 
                realistic enterprise datasets instead of polling live production Google Workspace APIs.
              </p>
            </div>
          </div>

          <div class="disclosure-item">
            <div class="disclosure-item__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
              </svg>
            </div>
            <div class="disclosure-item__content">
              <h4>Deterministic AI Triage</h4>
              <p>
                Urgency evaluation, categorization, and contextual reasoning utilize pre-computed model outputs and 
                local heuristics to ensure sub-second UI responsiveness without third-party LLM token limits.
              </p>
            </div>
          </div>

          <div class="disclosure-item">
            <div class="disclosure-item__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <div class="disclosure-item__content">
              <h4>Simulated OAuth & Identity</h4>
              <p>
                Authentication operates with automated developer bypass credentials, providing instant single-click 
                onboarding without requiring personal Google or Microsoft account authorization.
              </p>
            </div>
          </div>

          <div class="disclosure-item">
            <div class="disclosure-item__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
            </div>
            <div class="disclosure-item__content">
              <h4>Full Architectural Integrity</h4>
              <p>
                The entire frontend reactive state (NgRx 17), Chart.js communication analytics, triage filters, 
                and preference management remain 100% functional and interactive.
              </p>
            </div>
          </div>
        </div>

        <!-- User Consent Checkbox & Action Area -->
        <div class="consent-container">
          <label class="checkbox-label">
            <input 
              type="checkbox" 
              class="custom-checkbox" 
              [(ngModel)]="isAccepted" 
              (change)="onCheckboxChange()"
            />
            <span class="checkbox-text">
              I acknowledge that live cloud quotas are exhausted, and I accept exploring the Signal platform 
              under <strong>Free-Tier Sandbox Mode</strong> using simulated/dummy values.
            </span>
          </label>

          <div class="action-buttons">
            <button 
              class="btn-primary" 
              [disabled]="!isAccepted" 
              (click)="acceptAndProceed()"
            >
              <span>Acknowledge & Continue</span>
              <svg class="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>

            <button class="btn-secondary" (click)="returnToLogin()">
              Return to Sign In
            </button>
          </div>
        </div>

        <!-- Footnote -->
        <p class="footnote">
          Signal Architecture Audit • Multi-Service Decoupled Engine • Java 21 / Spring Boot 3 / Angular 17
        </p>
      </div>
    </div>
  `,
  styles: [`
    @import 'styles/tokens';

    .exhausted-container {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      width: 100vw;
      background-color: $bg-base;
      padding: $space-6 $space-4;
      box-sizing: border-box;
    }

    .exhausted-card {
      width: 100%;
      max-width: 680px;
      background-color: $bg-surface;
      border: 1px solid $border-subtle;
      border-radius: $radius-card;
      padding: $space-8;
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6);
      display: flex;
      flex-direction: column;
      gap: $space-5;
    }

    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: $space-3;
      border-bottom: 1px solid $border-subtle;
      padding-bottom: $space-4;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: $space-2;

      &__logo {
        width: 26px;
        height: 26px;
        object-fit: contain;
      }

      &__text {
        font-family: $font-display;
        font-size: $text-lg;
        color: $text-primary;
        font-weight: $weight-semibold;
        letter-spacing: 0.12em;
      }
    }

    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(245, 166, 35, 0.12);
      border: 1px solid rgba(245, 166, 35, 0.35);
      border-radius: 9999px;
      padding: 4px 12px;

      &__text {
        font-family: $font-display;
        font-size: $text-xs;
        color: #F5A623;
        font-weight: $weight-medium;
        letter-spacing: 0.05em;
      }
    }

    .pulse-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background-color: #F5A623;
      box-shadow: 0 0 8px #F5A623;
      animation: pulse 1.8s infinite;
    }

    @keyframes pulse {
      0% { transform: scale(0.9); opacity: 0.7; }
      50% { transform: scale(1.3); opacity: 1; }
      100% { transform: scale(0.9); opacity: 0.7; }
    }

    .headline {
      font-family: $font-body;
      font-size: $text-xl;
      font-weight: $weight-semibold;
      color: $text-primary;
      margin: 0;
      line-height: 1.3;
    }

    .subtitle {
      font-family: $font-body;
      font-size: $text-sm;
      color: $text-secondary;
      line-height: 1.6;
      margin: 0;

      strong {
        color: #8ab4f8;
      }
    }

    .disclosure-box {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: $space-4;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid $border-subtle;
      border-radius: $radius-badge;
      padding: $space-4;

      @media (max-width: 600px) {
        grid-template-columns: 1fr;
      }
    }

    .disclosure-item {
      display: flex;
      gap: $space-3;
      align-items: flex-start;

      &__icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: 8px;
        background: rgba(138, 180, 248, 0.08);
        color: #8ab4f8;
        flex-shrink: 0;
        margin-top: 2px;

        svg {
          width: 16px;
          height: 16px;
        }
      }

      &__content {
        h4 {
          font-family: $font-body;
          font-size: $text-sm;
          font-weight: $weight-medium;
          color: $text-primary;
          margin: 0 0 4px 0;
        }

        p {
          font-family: $font-body;
          font-size: $text-xs;
          color: $text-muted;
          line-height: 1.5;
          margin: 0;
        }
      }
    }

    .consent-container {
      display: flex;
      flex-direction: column;
      gap: $space-4;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(138, 180, 248, 0.2);
      border-radius: $radius-badge;
      padding: $space-5;
    }

    .checkbox-label {
      display: flex;
      align-items: flex-start;
      gap: $space-3;
      cursor: pointer;
      user-select: none;
    }

    .custom-checkbox {
      width: 18px;
      height: 18px;
      margin-top: 2px;
      cursor: pointer;
      accent-color: #8ab4f8;
      flex-shrink: 0;
    }

    .checkbox-text {
      font-family: $font-body;
      font-size: $text-sm;
      color: $text-secondary;
      line-height: 1.5;

      strong {
        color: $text-primary;
      }
    }

    .action-buttons {
      display: flex;
      gap: $space-3;
      align-items: center;
      flex-wrap: wrap;
    }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: $space-2;
      background-color: #8ab4f8;
      color: #1e1f20;
      font-family: $font-body;
      font-size: $text-sm;
      font-weight: $weight-semibold;
      padding: 10px 20px;
      border-radius: $radius-badge;
      border: none;
      cursor: pointer;
      transition: background-color 150ms ease, opacity 150ms ease, transform 100ms ease;

      &:hover:not(:disabled) {
        background-color: #aecbfa;
      }

      &:active:not(:disabled) {
        transform: scale(0.98);
      }

      &:disabled {
        opacity: 0.35;
        cursor: not-allowed;
      }

      .btn-arrow {
        width: 16px;
        height: 16px;
      }
    }

    .btn-secondary {
      background: transparent;
      color: $text-muted;
      font-family: $font-body;
      font-size: $text-sm;
      padding: 10px 16px;
      border-radius: $radius-badge;
      border: 1px solid $border-subtle;
      cursor: pointer;
      transition: color 150ms ease, border-color 150ms ease;

      &:hover {
        color: $text-primary;
        border-color: rgba(255, 255, 255, 0.2);
      }
    }

    .footnote {
      font-family: $font-display;
      font-size: 10px;
      color: $text-muted;
      text-align: center;
      margin: 0;
      letter-spacing: 0.04em;
    }
  `]
})
export class ServiceExhaustedComponent {
  private router = inject(Router);
  private authService = inject(AuthService);

  isAccepted = false;

  constructor() {
    this.isAccepted = localStorage.getItem('signal_sandbox_accepted') === 'true';
  }

  onCheckboxChange(): void {
    if (this.isAccepted) {
      localStorage.setItem('signal_sandbox_accepted', 'true');
    } else {
      localStorage.removeItem('signal_sandbox_accepted');
    }
  }

  acceptAndProceed(): void {
    if (!this.isAccepted) return;
    localStorage.setItem('signal_sandbox_accepted', 'true');

    const token = this.authService.getAccessToken();
    if (token) {
      this.router.navigate(['/app/triage']);
    } else {
      this.router.navigate(['/login']);
    }
  }

  returnToLogin(): void {
    this.router.navigate(['/login']);
  }
}
