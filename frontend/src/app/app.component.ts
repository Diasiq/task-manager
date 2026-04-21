import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from './services/auth.service';
import { User } from './models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="app">
      <nav>
        <div class="container flex-between">
          <div>
            <a routerLink="/" class="logo">📋 Task Manager</a>
          </div>
          <div>
            @if (isAuthenticated) {
              <span style="color: white; margin-right: 20px;">{{ currentUser?.username }}</span>
              <a routerLink="/projects">Projects</a>
              <a routerLink="/tasks">Tasks</a>
              <a (click)="logout()" style="cursor: pointer;">Logout</a>
            } @else {
              <a routerLink="/login">Login</a>
              <a routerLink="/register">Register</a>
            }
          </div>
        </div>
      </nav>
      
      <main class="container">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    nav {
      background-color: #2c3e50;
      padding: 0 20px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    nav a {
      color: white;
      text-decoration: none;
      display: inline-block;
      padding: 15px 20px;
      transition: background-color 0.3s;
    }

    nav a:hover {
      background-color: #3498db;
    }

    .logo {
      font-size: 20px;
      font-weight: bold;
      display: inline-block;
      padding: 15px 0;
    }

    main {
      flex: 1;
      padding: 20px;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
    }
  `]
})
export class AppComponent implements OnInit {
  isAuthenticated = false;
  currentUser: User | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.isAuthenticated = !!user;
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
