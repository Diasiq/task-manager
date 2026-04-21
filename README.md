# Task Manager - Web Application

A full-stack web application for managing tasks and projects built with **Angular** (frontend) and **Django + DRF** (backend).

## Group Members

- Student 1
- Student 2
- Student 3

## Project Features

### Frontend (Angular 17+)
- User authentication (Login/Register)
- JWT-based authorization with HTTP interceptor
- Create, read, update, delete projects
- Create, read, update, delete tasks with status and priority tracking
- Task categorization and assignment
- Comments on tasks
- Real-time UI updates
- Responsive design with CSS styling
- Routing with multiple named routes
- Form validation with reactive forms
- Error handling with user-friendly messages

### Backend (Django + DRF)
- User authentication with JWT tokens
- RESTful API with DRF
- Models: Project, Task, Category, TaskComment, Attachment
- Custom model manager for efficient queries
- Function-Based Views (FBV) for login and registration
- Class-Based Views (CBV) for category and logout operations
- ViewSets for automatic CRUD operations
- CORS configuration for Angular dev server
- Comprehensive error handling

## Technology Stack

### Backend
- Python 3.10+
- Django 4.2
- Django REST Framework 3.14
- djangorestframework-simplejwt (JWT authentication)
- django-cors-headers

### Frontend
- Angular 17+
- TypeScript
- RxJS
- Bootstrap-inspired CSS styling

## Getting Started

### Prerequisites
- Python 3.10 or higher
- Node.js 18+ and npm
- Git

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create and activate a virtual environment:
```bash
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run migrations:
```bash
python manage.py migrate
```

5. Create a superuser (optional):
```bash
python manage.py createsuperuser
```

6. Start the development server:
```bash
python manage.py runserver
```

The backend will run on `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
ng serve
# or
npm start
```

The frontend will run on `http://localhost:4200`

## API Endpoints

### Authentication
- `POST /api/auth/login/` - User login
- `POST /api/auth/register/` - User registration
- `GET /api/auth/profile/` - Get current user profile
- `POST /api/auth/logout/` - User logout

### Projects
- `GET /api/projects/` - List all projects
- `POST /api/projects/` - Create new project
- `GET /api/projects/{id}/` - Get project details
- `PUT /api/projects/{id}/` - Update project
- `DELETE /api/projects/{id}/` - Delete project

### Tasks
- `GET /api/tasks/` - List all tasks
- `POST /api/tasks/` - Create new task
- `GET /api/tasks/{id}/` - Get task details
- `PUT /api/tasks/{id}/` - Update task
- `DELETE /api/tasks/{id}/` - Delete task
- `GET /api/tasks/{id}/detail/` - Get full task details with comments
- `GET /api/tasks/{id}/comments/` - Get task comments
- `POST /api/tasks/{id}/comments/` - Add comment to task

### Categories
- `GET /api/categories/` - List all categories
- `POST /api/categories/` - Create new category

## Project Structure

```
task-manager/
├── backend/
│   ├── task_manager/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   ├── tasks/
│   │   ├── models.py          # 6 models + custom manager
│   │   ├── serializers.py     # 2 Serializers + 2 ModelSerializers
│   │   ├── views.py           # 2 FBV + 2 CBV + ViewSets
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── apps.py
│   ├── manage.py
│   ├── requirements.txt
│   └── db.sqlite3
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── login/
│   │   │   │   ├── register/
│   │   │   │   ├── dashboard/
│   │   │   │   ├── project-list/
│   │   │   │   ├── task-list/
│   │   │   │   └── task-detail/
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts
│   │   │   │   └── api.service.ts
│   │   │   ├── interceptors/
│   │   │   │   └── auth.interceptor.ts
│   │   │   ├── models/
│   │   │   │   └── index.ts      # TypeScript interfaces
│   │   │   ├── guards/
│   │   │   │   └── auth.guard.ts
│   │   │   ├── app.component.ts
│   │   │   └── app.routes.ts     # Routing config
│   │   ├── styles.css
│   │   ├── main.ts
│   │   └── index.html
│   ├── package.json
│   ├── angular.json
│   ├── tsconfig.json
│   └── .gitignore
│
├── README.md
├── postman-collection.json
└── .gitignore
```

## Key Features Implementation

### Authentication
- JWT tokens stored in localStorage
- HTTP interceptor automatically adds tokens to requests
- Protected routes with AuthGuard
- Login and registration pages

### CRUD Operations
- Create projects and tasks
- Update task status and priority
- Delete projects and tasks
- View detailed task information

### API Error Handling
- Comprehensive error messages
- Try-catch blocks in services
- User-friendly error alerts

### Frontend Features
- Form validation with FormsModule
- 4+ click events triggering API calls
- 4+ form controls with two-way binding
- Responsive grid layouts
- Badge components for status/priority
- Comment system for tasks

## Testing with Postman

1. Import the `postman-collection.json` file into Postman
2. Use the collection to test all API endpoints
3. Authentication tokens are automatically managed in Postman

See `postman-collection.json` for detailed examples of all requests.

## Deployment

### Backend Deployment
- Set `DEBUG = False` in settings.py
- Configure allowed hosts
- Use a production database (PostgreSQL recommended)
- Deploy using Gunicorn + Nginx

### Frontend Deployment
- Build for production: `ng build --configuration production`
- Deploy the `dist/` folder to a static hosting service
- Configure API endpoint for production backend

## Development Notes

### Django Admin
Access the Django admin panel at `http://localhost:8000/admin/` with superuser credentials.

### Database
SQLite is used for development. For production, use PostgreSQL.

### CORS
CORS is configured to allow requests from `localhost:4200` (Angular dev server).

## Future Enhancements

- Real-time notifications with WebSockets
- Task filtering and search
- File attachments
- User collaboration and permissions
- Email notifications
- Dashboard with statistics
- Task templates

## Troubleshooting

### Backend won't start
```bash
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

### Frontend won't start
```bash
npm install
ng serve
```

### CORS errors
Ensure Django CORS settings match your frontend URL.

### Token issues
Clear localStorage and re-login: `localStorage.clear()`

## License

This project is created for educational purposes.

## Contact

For questions or issues, please contact the project team.
