import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { Task, TaskComment } from '../../models';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    @if (task) {
      <div class="task-detail">
        <div class="flex-between mb-20">
          <h1>{{ task.title }}</h1>
          <div>
            <span [ngClass]="'badge badge-' + getStatusColor(task.status)">
              {{ task.status }}
            </span>
            <span [ngClass]="'badge badge-' + getPriorityColor(task.priority)" style="margin-left: 10px;">
              {{ task.priority }}
            </span>
          </div>
        </div>

        <div class="grid">
          <div class="card">
            <div class="card-header">Task Details</div>
            <p><strong>Description:</strong></p>
            <p>{{ task.description }}</p>
            
            <p><strong>Project:</strong> {{ task.project.name }}</p>
            <p><strong>Created By:</strong> {{ task.created_by.username }}</p>
            
            @if (task.assigned_to) {
              <p><strong>Assigned To:</strong> {{ task.assigned_to.username }}</p>
            }
            
            @if (task.category) {
              <p><strong>Category:</strong> {{ task.category.name }}</p>
            }
            
            @if (task.due_date) {
              <p><strong>Due Date:</strong> {{ task.due_date | date: 'short' }}</p>
            }
            
            <div style="margin-top: 15px;">
              <button (click)="editStatus()" class="btn-success">Update Status</button>
              <button (click)="deleteTask()" class="btn-danger">Delete Task</button>
            </div>
          </div>

          <div class="card">
            <div class="card-header">Comments</div>
            
            @if (comments.length === 0) {
              <p>No comments yet</p>
            } @else {
              <div class="comments-list">
                @for (comment of comments; track comment.id) {
                  <div style="padding: 10px; border-bottom: 1px solid #ecf0f1;">
                    <strong>{{ comment.author.username }}</strong>
                    <small style="display: block; color: #7f8c8d;">{{ comment.created_at | date: 'short' }}</small>
                    <p>{{ comment.content }}</p>
                  </div>
                }
              </div>
            }
            
            <div style="margin-top: 15px;">
              <textarea 
                [(ngModel)]="newComment"
                placeholder="Add a comment..."
                style="width: 100%; height: 80px;"
              ></textarea>
              <button (click)="addComment()" style="margin-top: 10px; width: 100%;">Add Comment</button>
            </div>
          </div>
        </div>
      </div>
    } @else if (loading) {
      <div class="loading">
        <div class="spinner"></div>
        <p>Loading task...</p>
      </div>
    } @else if (error) {
      <div class="alert alert-danger">{{ error }}</div>
    }
  `,
  styles: [`
    .task-detail {
      padding: 20px;
    }

    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 20px;
    }

    .comments-list {
      max-height: 300px;
      overflow-y: auto;
    }

    .mb-20 {
      margin-bottom: 20px;
    }

    button.btn-success {
      background-color: #27ae60;
      margin-right: 10px;
    }

    button.btn-danger {
      background-color: #e74c3c;
    }

    @media (max-width: 768px) {
      .grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class TaskDetailComponent implements OnInit {
  task: Task | null = null;
  comments: TaskComment[] = [];
  newComment = '';
  loading = false;
  error = '';

  constructor(
    private apiService: ApiService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadTask(Number(id));
    }
  }

  loadTask(id: number): void {
    this.loading = true;
    this.apiService.getTaskDetail(id).subscribe({
      next: (data) => {
        this.task = data;
        this.comments = data.comments || [];
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load task';
        this.loading = false;
      }
    });
  }

  addComment(): void {
    if (!this.newComment.trim() || !this.task) {
      return;
    }

    this.apiService.addTaskComment(this.task.id, this.newComment).subscribe({
      next: (comment) => {
        this.comments.push(comment);
        this.newComment = '';
      },
      error: (error) => {
        this.error = 'Failed to add comment';
      }
    });
  }

  editStatus(): void {
    if (!this.task) return;
    
    const newStatus = prompt(
      'Enter new status (todo, in_progress, done):',
      this.task.status
    );
    if (newStatus) {
      this.apiService.updateTask(this.task.id, { status: newStatus as any }).subscribe({
        next: (updatedTask) => {
          if (this.task) {
            this.task.status = updatedTask.status;
          }
        }
      });
    }
  }

  deleteTask(): void {
    if (!this.task) return;
    
    if (confirm('Are you sure you want to delete this task?')) {
      this.apiService.deleteTask(this.task.id).subscribe({
        next: () => {
          window.history.back();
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
