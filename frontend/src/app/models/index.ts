export interface User {
  id: number;
  username: string;
  email: string;
  first_name?: string;
  last_name?: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  owner: User;
  task_count: number;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  name: string;
  description: string;
  color: string;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  project: Project;
  category?: Category;
  created_by: User;
  assigned_to?: User;
  created_at: string;
  updated_at: string;
  due_date?: string;
  comments: TaskComment[];
  attachments: Attachment[];
}

export interface TaskComment {
  id: number;
  content: string;
  author: User;
  created_at: string;
  updated_at: string;
}

export interface Attachment {
  id: number;
  file: string;
  uploaded_by: User;
  uploaded_at: string;
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user: User;
}
