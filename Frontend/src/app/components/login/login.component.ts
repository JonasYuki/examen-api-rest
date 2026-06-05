import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-wrapper">
      <div class="login-card card">
        <div class="login-header">
          <h2>🏫 UPL-Manager</h2>
          <p>Connexion à l'espace Administration</p>
        </div>
        
        <div *ngIf="errorMsg" class="error-banner">{{ errorMsg }}</div>
        
        <form (ngSubmit)="onLogin()">
          <div class="form-group">
            <label>Nom d'utilisateur</label>
            <input type="text" [(ngModel)]="username" name="username" required placeholder="admin">
          </div>
          
          <div class="form-group">
            <label>Mot de passe</label>
            <input type="password" [(ngModel)]="password" name="password" required placeholder="••••••••">
          </div>
          
          <button type="submit" class="full-width login-btn" [disabled]="loading">
            {{ loading ? 'Connexion en cours...' : 'Se connecter' }}
          </button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: linear-gradient(135deg, var(--bg-color), #e2e8f0);
    }
    .login-card {
      width: 100%;
      max-width: 400px;
      padding: 40px;
    }
    .login-header {
      text-align: center;
      margin-bottom: 30px;
    }
    .login-header h2 {
      color: var(--primary);
      margin: 0 0 10px 0;
      font-size: 28px;
    }
    .login-header p {
      color: var(--accent);
      margin: 0;
      font-weight: 600;
    }
    .form-group {
      margin-bottom: 20px;
    }
    .form-group label {
      display: block;
      margin-bottom: 8px;
      color: var(--text-muted);
      font-weight: 500;
      font-size: 14px;
    }
    .login-btn {
      margin-top: 10px;
      height: 46px;
      font-size: 16px;
      justify-content: center;
    }
    .error-banner {
      margin-bottom: 20px;
    }
  `]
})
export class LoginComponent {
  username = '';
  password = '';
  errorMsg = '';
  loading = false;

  constructor(private api: ApiService, private router: Router) {}

  onLogin() {
    if (!this.username || !this.password) return;
    
    this.loading = true;
    this.errorMsg = '';
    
    this.api.login({ username: this.username, password: this.password }).subscribe({
      next: (res) => {
        // Enregistrement du Token JWT
        localStorage.setItem('access_token', res.access);
        localStorage.setItem('refresh_token', res.refresh);
        this.loading = false;
        // Redirection vers le dashboard
        this.router.navigate(['/admin-dashboard']);
      },
      error: () => {
        this.errorMsg = 'Identifiants incorrects.';
        this.loading = false;
      }
    });
  }
}
