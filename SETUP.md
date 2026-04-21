# Task Manager - Complete Setup Guide

## Project Overview

**Task Manager** is a full-stack web application for managing projects and tasks built with:
- **Backend**: Django + Django REST Framework
- **Frontend**: Angular 17+
- **Database**: SQLite (development), PostgreSQL (production)
- **Authentication**: JWT tokens

## Quick Start

### Run Both Servers (Windows)

```bash
# Terminal 1: Start Django Backend
cd backend
venv\Scripts\activate
python manage.py runserver

# Terminal 2: Start Angular Frontend
cd frontend
npm start
```

Then open: http://localhost:4200

### Run Both Servers (macOS/Linux)

```bash
# Terminal 1: Start Django Backend
cd backend
source venv/bin/activate
python manage.py runserver

# Terminal 2: Start Angular Frontend
cd frontend
npm start
```

## Detailed Setup Instructions

### Backend Setup (Django)

**Step 1: Create Virtual Environment**
```bash
cd backend
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
```

**Step 2: Install Dependencies**
```bash
pip install -r requirements.txt
```

**Step 3: Run Migrations**
```bash
python manage.py migrate
```

**Step 4: Create Superuser (Optional)**
```bash
python manage.py createsuperuser
# Then access admin at: http://localhost:8000/admin
```

**Step 5: Start Backend Server**
```bash
python manage.py runserver
```

Backend runs on: `http://localhost:8000`

### Frontend Setup (Angular)

**Step 1: Install Dependencies**
```bash
cd frontend
npm install
```

**Step 2: Start Development Server**
```bash
ng serve
# or
npm start
```

Frontend runs on: `http://localhost:4200`

## Testing the Application

### Pre-loaded Test Data

Create test data through the UI:

1. **Register** a new user
2. **Create** a project
3. **Add** tasks to the project
4. **Update** task status
5. **Add** comments to tasks

### Using Postman

1. Import `postman-collection.json` into Postman
2. Create environment variables:
   - `base_url`: http://localhost:8000/api
   - `access_token`: (Retrieved from login endpoint)
3. Test all endpoints sequentially

### API Testing Flow

1. **Register**: POST /auth/register/
2. **Login**: POST /auth/login/ (Save access_token)
3. **Create Project**: POST /projects/
4. **List Projects**: GET /projects/
5. **Create Task**: POST /tasks/
6. **Update Task**: PUT /tasks/{id}/
7. **Add Comment**: POST /tasks/{id}/comments/

## Project Requirements Checklist

### Django Backend ✅
- [x] 4+ Models (Project, Task, Category, TaskComment, Attachment)
- [x] 1 Custom Model Manager (TaskManager with helper methods)
- [x] 2+ ForeignKey Relationships (Task→Project, Task→Category, etc.)
- [x] 2 Serializers.Serializer (UserSerializer, LoginSerializer)
- [x] 2 ModelSerializer (ProjectSerializer, TaskSerializer, etc.)
- [x] 2 Function-Based Views (login_view, register_view)
- [x] 2 Class-Based Views (LogoutView, CategoryListCreateView)
- [x] JWT Token Authentication
- [x] Full CRUD Operations (via ViewSets)
- [x] Tasks linked to authenticated user
- [x] CORS Configuration

### Angular Frontend ✅
- [x] Interfaces for API models
- [x] Services (AuthService, ApiService)
- [x] HTTP Interceptor for JWT
- [x] 4+ Click Events (Login, Create, Delete, Update)
- [x] 4+ Form Controls with [(ngModel)] (Login, Register, Create forms)
- [x] CSS Styling (Global styles + component styles)
- [x] 3+ Named Routes (/, /projects, /tasks, /tasks/:id, /login, /register)
- [x] @if for conditional rendering (Angular 17+)
- [x] @for loops (Angular 17+)
- [x] Login Page
- [x] Logout Functionality
- [x] Error Handling (try-catch, error alerts)

## File Structure

```
task-manager/
├── backend/
│   ├── task_manager/              # Django project
│   │   ├── __init__.py
│   │   ├── settings.py            # Configuration
│   │   ├── urls.py                # URL routing
│   │   ├── wsgi.py
│   │   └── asgi.py
│   ├── tasks/                     # Django app
│   │   ├── models.py              # 6 Models
│   │   ├── serializers.py         # 4 Serializers
│   │   ├── views.py               # All views
│   │   ├── urls.py                # API routes
│   │   ├── admin.py
│   │   └── apps.py
│   ├── manage.py
│   ├── requirements.txt
│   ├── db.sqlite3
│   └── .gitignore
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
│   │   │   │   └── index.ts
│   │   │   ├── guards/
│   │   │   │   └── auth.guard.ts
│   │   │   ├── app.component.ts
│   │   │   └── app.routes.ts
│   │   ├── styles.css
│   │   ├── main.ts
│   │   └── index.html
│   ├── package.json
│   ├── angular.json
│   ├── tsconfig.json
│   ├── .gitignore
│   └── .gitkeep
│
├── README.md
├── SETUP.md (THIS FILE)
├── postman-collection.json
└── .gitignore
```

## Troubleshooting

### Backend Issues

**ERROR: Port 8000 already in use**
```bash
python manage.py runserver 8001
# Or kill the process using port 8000
```

**ERROR: ModuleNotFoundError**
```bash
# Ensure virtual environment is activated
venv\Scripts\activate  # Windows
source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
```

**ERROR: Migrations fail**
```bash
python manage.py makemigrations
python manage.py migrate
```

### Frontend Issues

**ERROR: Command not found 'ng'**
```bash
npm install -g @angular/cli
```

**ERROR: Port 4200 already in use**
```bash
ng serve --port 4201
```

**ERROR: Dependencies not installed**
```bash
rm -rf node_modules package-lock.json
npm install
```

## Common Commands

### Django Commands
```bash
# Create app
python manage.py startapp appname

# Make migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Start server
python manage.py runserver

# Access shell
python manage.py shell

# Create test data
python manage.py shell < fixtures/seed.py
```

### Angular Commands
```bash
# Create component
ng generate component components/mycomponent

# Create service
ng generate service services/myservice

# Build for production
ng build --configuration production

# Run tests
ng test

# Build and serve
ng serve
```

## Database

### Reset Database
```bash
# Delete db.sqlite3
rm db.sqlite3
# Or on Windows:
del db.sqlite3

# Re-migrate
python manage.py migrate
```

### Backup Database
```bash
cp db.sqlite3 db.sqlite3.backup
```

## Performance Tips

1. **Use pagination** for large lists
2. **Cache API responses** where appropriate
3. **Lazy load** components
4. **Minify assets** for production
5. **Use CDN** for static files

## Security Considerations

⚠️ **Before Production:**
- [ ] Change Django SECRET_KEY
- [ ] Set DEBUG = False
- [ ] Configure ALLOWED_HOSTS
- [ ] Use environment variables for sensitive data
- [ ] Enable HTTPS
- [ ] Set secure cookie flags
- [ ] Configure CORS properly
- [ ] Use PostgreSQL instead of SQLite
- [ ] Set up rate limiting
- [ ] Configure backup strategy

## Deployment Checklist

### Backend
- [ ] Configure production database
- [ ] Set up Gunicorn/Uvicorn
- [ ] Configure Nginx reverse proxy
- [ ] Set up SSL certificates
- [ ] Configure logging
- [ ] Set up monitoring
- [ ] Configure backups

### Frontend
- [ ] Build with production settings
- [ ] Configure API endpoint
- [ ] Set up CDN
- [ ] Configure caching
- [ ] Test performance
- [ ] Set up analytics

## Support & Documentation

- Django: https://docs.djangoproject.com/
- DRF: https://www.django-rest-framework.org/
- Angular: https://angular.io/docs
- JWT: https://tools.ietf.org/html/rfc7519

## Git Workflow

```bash
# Clone repository
git clone <repo-url>
cd task-manager

# Create feature branch
git checkout -b feature/feature-name

# Make changes and commit
git add .
git commit -m "Add feature"

# Push to remote
git push origin feature/feature-name

# Create pull request on GitHub
```

## Contact & Questions

For issues or questions:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Contact team members
4. Check documentation

---

**Ready to start development? Follow the Quick Start section above!**
