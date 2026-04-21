import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Project } from '../../models';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div>
      <div class="flex-between mb-20">
        <h1>Projects</h1>
        <button (click)="toggleForm()">{{ showForm ? 'Cancel' : 'New Project' }}</button>
      </div>

      @if (showForm) {
        <div class="card mb-20">
          <div class="card-header">Create New Project</div>
          <form (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label>Project Name:</label>
              <input 
                type="text" 
                [(ngModel)]="formData.name"
                name="name"
                required
              >
            </div>
            
            <div class="form-group">
              <label>Description:</label>
              <textarea 
                [(ngModel)]="formData.description"
                name="description"
              ></textarea>
            </div>
            
            <button type="submit" [disabled]="loading">
              {{ loading ? 'Creating...' : 'Create' }}
            </button>
          </form>
        </div>
      }

      @if (error) {
        <div class="alert alert-danger">{{ error }}</div>
      }

      @if (success) {
        <div class="alert alert-success">{{ success }}</div>
      }

      <div class="projects-grid">
        @if (projects.length === 0) {
          <p>No projects yet. Create one to get started!</p>
        } @else {
          @for (project of projects; track project.id) {
            <div class="card">
              <div class="card-header">{{ project.name }}</div>
              <p>{{ project.description }}</p>
              <small>Owner: {{ project.owner.username }}</small>
              <br>
              <small>Tasks: {{ project.task_count }}</small>
              <div style="margin-top: 10px;">
                <a routerLink="/tasks" [queryParams]="{ project: project.id }" style="color: #3498db; text-decoration: none;">View Tasks</a>
                <button (click)="deleteProject(project.id)" class="btn-danger" style="float: right;">Delete</button>
              </div>
            </div>
          }
        }
      </div>
    </div>
  `,
  styles: [`
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }

    .mb-20 {
      margin-bottom: 20px;
    }

    button.btn-danger {
      background-color: #e74c3c;
      padding: 5px 10px;
      font-size: 12px;
    }
  `]
})
export class ProjectListComponent implements OnInit {
  projects: Project[] = [];
  showForm = false;
  loading = false;
  error = '';
  success = '';
  formData = {
    name: '',
    description: ''
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.apiService.getProjects().subscribe({
      next: (data) => {
        this.projects = data;
      },
      error: (error) => {
        this.error = 'Failed to load projects';
      }
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }

  onSubmit(): void {
    if (!this.formData.name.trim()) {
      this.error = 'Project name is required';
      return;
    }

    this.loading = true;
    this.error = '';

    this.apiService.createProject(this.formData).subscribe({
      next: (project) => {
        this.projects.unshift(project);
        this.success = 'Project created successfully!';
        this.resetForm();
        setTimeout(() => this.success = '', 3000);
      },
      error: (error) => {
        this.error = 'Failed to create project';
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  deleteProject(id: number): void {
    if (confirm('Are you sure you want to delete this project?')) {
      this.apiService.deleteProject(id).subscribe({
        next: () => {
          this.projects = this.projects.filter(p => p.id !== id);
          this.success = 'Project deleted successfully!';
          setTimeout(() => this.success = '', 3000);
        },
        error: (error) => {
          this.error = 'Failed to delete project';
        }
      });
    }
  }

  private resetForm(): void {
    this.formData = { name: '', description: '' };
    this.showForm = false;
  }
}
