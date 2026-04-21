import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Project, Task } from '../../models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div>
      <h1>Dashboard</h1>
      
      <div class="dashboard-grid">
        <div class="card">
          <div class="card-header">Your Projects</div>
          @if (projects.length === 0) {
            <p>No projects yet. <a routerLink="/projects">Create one</a></p>
          } @else {
            <ul style="list-style: none;">
              @for (project of projects; track project.id) {
                <li style="padding: 10px 0; border-bottom: 1px solid #ecf0f1;">
                  <strong>{{ project.name }}</strong>
                  <br>
                  <small>Tasks: {{ project.task_count }}</small>
                </li>
              }
            </ul>
          }
        </div>

        <div class="card">
          <div class="card-header">Recent Tasks</div>
          @if (recentTasks.length === 0) {
            <p>No tasks yet. <a routerLink="/tasks">Create one</a></p>
          } @else {
            <ul style="list-style: none;">
              @for (task of recentTasks.slice(0, 5); track task.id) {
                <li style="padding: 10px 0; border-bottom: 1px solid #ecf0f1;">
                  <strong>{{ task.title }}</strong>
                  <br>
                  <small>Status: <span [ngClass]="'badge badge-' + getStatusColor(task.status)">{{ task.status }}</span></small>
                </li>
              }
            </ul>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }

    a {
      color: #3498db;
      text-decoration: none;
    }

    a:hover {
      text-decoration: underline;
    }
  `]
})
export class DashboardComponent implements OnInit {
  projects: Project[] = [];
  recentTasks: Task[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadProjects();
    this.loadTasks();
  }

  loadProjects(): void {
    this.apiService.getProjects().subscribe({
      next: (data) => {
        this.projects = data.slice(0, 5);
      }
    });
  }

  loadTasks(): void {
    this.apiService.getTasks().subscribe({
      next: (data) => {
        this.recentTasks = data;
      }
    });
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'todo': 'warning',
      'in_progress': 'primary',
      'done': 'success'
    };
    return colors[status] || 'primary';
  }
}
