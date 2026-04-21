import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Task, Project, Category } from '../../models';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div>
      <div class="flex-between mb-20">
        <h1>Tasks</h1>
        <button (click)="toggleForm()">{{ showForm ? 'Cancel' : 'New Task' }}</button>
      </div>

      @if (showForm) {
        <div class="card mb-20">
          <div class="card-header">Create New Task</div>
          <form (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label>Task Title:</label>
              <input 
                type="text" 
                [(ngModel)]="formData.title"
                name="title"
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

            <div class="form-group">
              <label>Priority:</label>
              <select [(ngModel)]="formData.priority" name="priority">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div class="form-group">
              <label>Status:</label>
              <select [(ngModel)]="formData.status" name="status">
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>

            <div class="form-group">
              <label>Project:</label>
              <select [(ngModel)]="formData.project_id" name="project_id" required>
                <option value="">Select a project</option>
                @for (project of projects; track project.id) {
                  <option [value]="project.id">{{ project.name }}</option>
                }
              </select>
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

      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Project</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @if (tasks.length === 0) {
              <tr>
                <td colspan="5" style="text-align: center; padding: 20px;">No tasks yet</td>
              </tr>
            } @else {
              @for (task of tasks; track task.id) {
                <tr>
                  <td>{{ task.title }}</td>
                  <td>
                    <span [ngClass]="'badge badge-' + getStatusColor(task.status)">
                      {{ task.status }}
                    </span>
                  </td>
                  <td>
                    <span [ngClass]="'badge badge-' + getPriorityColor(task.priority)">
                      {{ task.priority }}
                    </span>
                  </td>
                  <td>{{ task.project.name }}</td>
                  <td>
                    <a [routerLink]="['/tasks', task.id]" style="margin-right: 10px; color: #3498db; text-decoration: none;">View</a>
                    <button (click)="deleteTask(task.id)" class="btn-danger" style="padding: 5px 10px; font-size: 12px;">Delete</button>
                  </td>
                </tr>
              }
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .table-responsive {
      overflow-x: auto;
      margin-top: 20px;
    }

    .mb-20 {
      margin-bottom: 20px;
    }

    button.btn-danger {
      background-color: #e74c3c;
    }
  `]
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  projects: Project[] = [];
  showForm = false;
  loading = false;
  error = '';
  formData = {
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    project_id: '',
    category_id: null,
    assigned_to_id: null
  };

  constructor(
    private apiService: ApiService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadTasks();
    this.loadProjects();
  }

  loadTasks(): void {
    this.apiService.getTasks().subscribe({
      next: (data) => {
        this.tasks = data;
      },
      error: (error) => {
        this.error = 'Failed to load tasks';
      }
    });
  }

  loadProjects(): void {
    this.apiService.getProjects().subscribe({
      next: (data) => {
        this.projects = data;
      }
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  onSubmit(): void {
    if (!this.formData.title.trim()) {
      this.error = 'Task title is required';
      return;
    }
    if (!this.formData.project_id) {
      this.error = 'Project is required';
      return;
    }

    this.loading = true;
    this.error = '';

    this.apiService.createTask(this.formData as any).subscribe({
      next: (task) => {
        this.tasks.unshift(task);
        this.formData = {
          title: '',
          description: '',
          status: 'todo',
          priority: 'medium',
          project_id: '',
          category_id: null,
          assigned_to_id: null
        };
        this.showForm = false;
      },
      error: (error) => {
        this.error = 'Failed to create task';
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  deleteTask(id: number): void {
    if (confirm('Are you sure you want to delete this task?')) {
      this.apiService.deleteTask(id).subscribe({
        next: () => {
          this.tasks = this.tasks.filter(t => t.id !== id);
        },
        error: (error) => {
          this.error = 'Failed to delete task';
        }
      });
    }
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'todo': 'warning',
      'in_progress': 'primary',
      'done': 'success'
    };
    return colors[status] || 'primary';
  }

  getPriorityColor(priority: string): string {
    const colors: { [key: string]: string } = {
      'low': 'primary',
      'medium': 'warning',
      'high': 'danger'
    };
    return colors[priority] || 'primary';
  }
}
