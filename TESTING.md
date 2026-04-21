# Полный Гайд Тестирования Task Manager

## 1. Тестирование Backend (Django)

### Шаг 1: Запуск Django сервера

```bash
cd backend
venv\Scripts\activate  # Windows
# или на Mac/Linux: source venv/bin/activate

python manage.py runserver
```

**Ожидаемый результат:**
```
Starting development server at http://127.0.0.1:8000/
Quit the server with CTRL-BREAK (then CTRL-C).
```

### Шаг 2: Проверка базы данных

```bash
# Применить миграции
python manage.py migrate

# Создать суперпользователя для админ-панели
python manage.py createsuperuser
# Введите username: admin
# Введите email: admin@example.com
# Введите password: admin123
```

### Шаг 3: Доступ к Django Admin

1. Откройте браузер: http://localhost:8000/admin
2. Введите credentials (admin/admin123)
3. Увидите все модели (Projects, Tasks, Categories, Comments)

### Шаг 4: Тестирование API через браузер

**Все эндпоинты доступны на:**

```
http://localhost:8000/api/
```

---

## 2. Тестирование Postman (РЕКОМЕНДУЕМЫЙ СПОСОБ)

### Установка Postman

1. Скачайте Postman: https://www.postman.com/downloads/
2. Установите
3. Откройте Postman

### Импорт коллекции

1. В Postman нажмите **Import**
2. Выберите файл: `postman-collection.json`
3. Коллекция загружена!

### Тесты в Правильном Порядке

#### **1️⃣ REGISTER (Регистрация)**
```
POST http://localhost:8000/api/auth/register/

Body (JSON):
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "testpass123",
  "first_name": "Test",
  "last_name": "User"
}

✅ Ожидаемый ответ (201):
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGci...",
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGci...",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com",
    "first_name": "Test",
    "last_name": "User"
  }
}
```

#### **2️⃣ СОХРАНИТЕ access_token**
```
В Postman:
1. Выберите вкладку "Tests"
2. Добавьте код:

var jsonData = pm.response.json();
pm.environment.set("access_token", jsonData.access);

3. Нажмите Send - токен сохранится автоматически
```

#### **3️⃣ GET PROFILE (Проверка профиля)**
```
GET http://localhost:8000/api/auth/profile/

Headers:
Authorization: Bearer {{access_token}}

✅ Ожидаемый ответ (200):
{
  "id": 1,
  "username": "testuser",
  "email": "test@example.com",
  "first_name": "Test",
  "last_name": "User"
}
```

#### **4️⃣ CREATE PROJECT (Создание проекта)**
```
POST http://localhost:8000/api/projects/

Headers:
Authorization: Bearer {{access_token}}
Content-Type: application/json

Body:
{
  "name": "Website Redesign",
  "description": "Redesign the company website"
}

✅ Ожидаемый ответ (201):
{
  "id": 1,
  "name": "Website Redesign",
  "description": "Redesign the company website",
  "owner": { ... },
  "task_count": 0,
  "created_at": "2024-04-14T10:30:00Z",
  "updated_at": "2024-04-14T10:30:00Z"
}

💾 Сохраните project_id: 1
```

#### **5️⃣ LIST PROJECTS (Список проектов)**
```
GET http://localhost:8000/api/projects/

Headers:
Authorization: Bearer {{access_token}}

✅ Ожидаемый ответ (200):
[
  {
    "id": 1,
    "name": "Website Redesign",
    ...
  }
]
```

#### **6️⃣ CREATE CATEGORY (Создание категории)**
```
POST http://localhost:8000/api/categories/

Headers:
Authorization: Bearer {{access_token}}
Content-Type: application/json

Body:
{
  "name": "Design",
  "description": "Design tasks",
  "color": "#3498db"
}

✅ Ожидаемый ответ (201):
{
  "id": 1,
  "name": "Design",
  "description": "Design tasks",
  "color": "#3498db"
}
```

#### **7️⃣ CREATE TASK (Создание задачи)**
```
POST http://localhost:8000/api/tasks/

Headers:
Authorization: Bearer {{access_token}}
Content-Type: application/json

Body:
{
  "title": "Design Homepage",
  "description": "Create homepage design mockups",
  "status": "todo",
  "priority": "high",
  "project_id": 1,
  "category_id": 1,
  "assigned_to_id": null
}

✅ Ожидаемый ответ (201):
{
  "id": 1,
  "title": "Design Homepage",
  "description": "Create homepage design mockups",
  "status": "todo",
  "priority": "high",
  "project": { ... },
  "category": { ... },
  "created_by": { ... },
  "created_at": "...",
  ...
}

💾 Сохраните task_id: 1
```

#### **8️⃣ LIST TASKS (Список задач)**
```
GET http://localhost:8000/api/tasks/

Headers:
Authorization: Bearer {{access_token}}

✅ Ожидаемый ответ (200):
[
  {
    "id": 1,
    "title": "Design Homepage",
    ...
  }
]
```

#### **9️⃣ GET TASK DETAIL (Детали задачи)**
```
GET http://localhost:8000/api/tasks/1/detail/

Headers:
Authorization: Bearer {{access_token}}

✅ Ожидаемый ответ (200):
{
  "id": 1,
  "title": "Design Homepage",
  "description": "Create homepage design mockups",
  "status": "todo",
  "priority": "high",
  "project": { ... },
  "category": { ... },
  "created_by": { ... },
  "assigned_to": null,
  "created_at": "...",
  "updated_at": "...",
  "due_date": null,
  "comments": [],
  "attachments": []
}
```

#### **🔟 UPDATE TASK (Обновление задачи)**
```
PUT http://localhost:8000/api/tasks/1/

Headers:
Authorization: Bearer {{access_token}}
Content-Type: application/json

Body:
{
  "title": "Design Homepage - Updated",
  "status": "in_progress",
  "priority": "high",
  "project_id": 1
}

✅ Ожидаемый ответ (200):
{
  "id": 1,
  "title": "Design Homepage - Updated",
  "status": "in_progress",
  ...
}
```

#### **1️⃣1️⃣ ADD COMMENT (Добавить комментарий)**
```
POST http://localhost:8000/api/tasks/1/comments/

Headers:
Authorization: Bearer {{access_token}}
Content-Type: application/json

Body:
{
  "content": "Great work! Let's proceed to the next phase."
}

✅ Ожидаемый ответ (201):
{
  "id": 1,
  "content": "Great work! Let's proceed to the next phase.",
  "author": { ... },
  "created_at": "...",
  "updated_at": "..."
}
```

#### **1️⃣2️⃣ GET TASK COMMENTS (Получить комментарии)**
```
GET http://localhost:8000/api/tasks/1/comments/

Headers:
Authorization: Bearer {{access_token}}

✅ Ожидаемый ответ (200):
[
  {
    "id": 1,
    "content": "Great work! ...",
    "author": { ... },
    "created_at": "...",
    "updated_at": "..."
  }
]
```

#### **1️⃣3️⃣ DELETE TASK (Удалить задачу)**
```
DELETE http://localhost:8000/api/tasks/1/

Headers:
Authorization: Bearer {{access_token}}

✅ Ожидаемый ответ (204 No Content):
```

#### **1️⃣4️⃣ DELETE PROJECT (Удалить проект)**
```
DELETE http://localhost:8000/api/projects/1/

Headers:
Authorization: Bearer {{access_token}}

✅ Ожидаемый ответ (204 No Content):
```

#### **1️⃣5️⃣ LOGOUT (Выход)**
```
POST http://localhost:8000/api/auth/logout/

Headers:
Authorization: Bearer {{access_token}}

✅ Ожидаемый ответ (200):
{
  "message": "Successfully logged out"
}
```

---

## 3. Тестирование Frontend (Angular)

### Запуск Angular сервера

```bash
cd frontend
npm install  # Первый раз
npm start    # ng serve
```

**Ожидаемый результат:**
```
✔ Compiled successfully.
✔ Built successfully.
Client application bundle generation complete.
```

Откройте: http://localhost:4200

### Тестовый Сценарий 1: Регистрация

1. Страница: http://localhost:4200/register
2. Заполните форму:
   - Username: `testuser`
   - Email: `test@example.com`
   - First Name: `Test`
   - Last Name: `User`
   - Password: `testpass123`
3. Нажмите **Register**
4. ✅ Должны перейти на главную страницу

### Тестовый Сценарий 2: Вход

1. Страница: http://localhost:4200/login
2. Заполните форму:
   - Username: `testuser`
   - Password: `testpass123`
3. Нажмите **Login**
4. ✅ Должны перейти на **Dashboard**

### Тестовый Сценарий 3: Dashboard

1. Должны видеть:
   - ✅ Приветствие с именем пользователя
   - ✅ Список проектов
   - ✅ Список последних задач
2. Навигация в top меню:
   - ✅ Projects
   - ✅ Tasks
   - ✅ Logout

### Тестовый Сценарий 4: Создание Проекта

1. Нажмите **Projects** в навигации
2. Нажмите **New Project**
3. Форма появится:
   - Project Name: `My First Project`
   - Description: `Testing project creation`
4. Нажмите **Create**
5. ✅ Проект появился в списке

### Тестовый Сценарий 5: Создание Задачи

1. Нажмите **Tasks** в навигации
2. Нажмите **New Task**
3. Форма появится:
   - Task Title: `Design Homepage`
   - Description: `Create beautiful homepage`
   - Priority: `High`
   - Status: `To Do`
   - Project: Выберите созданный проект
4. Нажмите **Create**
5. ✅ Задача появилась в таблице

### Тестовый Сценарий 6: Просмотр Деталей Задачи

1. В списке задач нажмите **View** для задачи
2. Должны видеть:
   - ✅ Название и описание
   - ✅ Статус и приоритет
   - ✅ Проект и категория
   - ✅ Раздел комментариев
3. Нажмите **Update Status** и измените на `In Progress`
4. ✅ Статус обновился

### Тестовый Сценарий 7: Добавление Комментария

1. На странице задачи (Task Detail)
2. В разделе Comments введите текст:
   - `Great progress! Keep going.`
3. Нажмите **Add Comment**
4. ✅ Комментарий появился выше

### Тестовый Сценарий 8: Удаление Задачи

1. На странице задачи нажмите **Delete Task**
2. Подтвердите удаление
3. ✅ Перенаправились на список задач

### Тестовый Сценарий 9: Удаление Проекта

1. На странице Projects
2. Нажмите **Delete** для проекта
3. Подтвердите удаление
4. ✅ Проект исчез из списка

### Тестовый Сценарий 10: Выход

1. Нажмите **Logout** в навигации
2. ✅ Перенаправились на /login
3. ✅ localStorage очищен

---

## 4. Проверка Интеграции

### Полный Цикл Backend→Frontend

```
1. Откройте Postman → Создайте Project
2. Откройте Angular → Projects → Должны видеть проект
3. Angular → Create Task → Выберите проект из Postman
4. Postman → GET /tasks → Должна быть новая задача
5. Angular → View Task Detail
6. Postman → Update Task status → in_progress
7. Angular → Refresh (F5) → Статус обновился ✅
```

---

## 5. Проверка Ошибок

### Тестирование Обработки Ошибок

#### Error 1: Неправильный пароль
```
Postman:
POST /auth/login/
Body: {"username": "testuser", "password": "wrong"}

✅ Ожидаемо 401: {"error": "Invalid credentials"}
```

#### Error 2: Незавершённая форма
```
Angular: Оставить Username пустым при логине
Нажать Login

✅ Должно быть сообщение об ошибке
```

#### Error 3: Удаление несуществующей задачи
```
Postman:
DELETE /tasks/9999/

✅ Ожидаемо 404: {"detail": "Not found."}
```

#### Error 4: Отсутствие токена
```
Postman:
GET /projects/
БЕЗ headers Authorization

✅ Ожидаемо 401: {"detail": "Authentication credentials were not provided."}
```

---

## 6. Проверка Безопасности

### Test: JWT токен

1. В Postman login, скопируйте access token
2. Попробуйте использовать старый refresh token
3. ✅ Должно работать (токены в разных временных окнах)

### Test: CORS

```
Angular (http://localhost:4200) → запросы к Django (http://localhost:8000)
✅ Должно работать без CORS ошибок
```

### Test: Защита данных

```
1. Автор создаёт Project
2. Другой пользователь регистрируется
3. Попытается получить чужой Project

✅ Должна быть ошибка/пусто
```

---

## 7. Чек-лист Тестирования

### ✅ Backend Работает
- [ ] Django сервер запущен на 8000
- [ ] Миграции применены
- [ ] Суперпользователь создан
- [ ] Admin панель доступна
- [ ] API доступно на /api/

### ✅ Frontend Работает
- [ ] Angular сервер запущен на 4200
- [ ] Приложение загружается
- [ ] Нет ошибок в консоли (F12)
- [ ] Стили загружаются правильно

### ✅ Authentication
- [ ] Регистрация работает
- [ ] Логин работает
- [ ] Токен сохраняется
- [ ] Logout отчищает данные
- [ ] Protected routes работают

### ✅ CRUD Operations
- [ ] ✅ Create Project
- [ ] ✅ Read Projects
- [ ] ✅ Update Project
- [ ] ✅ Delete Project
- [ ] ✅ Create Task
- [ ] ✅ Read Tasks
- [ ] ✅ Update Task
- [ ] ✅ Delete Task

### ✅ API Endpoints
- [ ] POST /auth/register/ ✅
- [ ] POST /auth/login/ ✅
- [ ] GET /auth/profile/ ✅
- [ ] POST /auth/logout/ ✅
- [ ] GET /projects/ ✅
- [ ] POST /projects/ ✅
- [ ] DELETE /projects/{id}/ ✅
- [ ] GET /tasks/ ✅
- [ ] POST /tasks/ ✅
- [ ] PUT /tasks/{id}/ ✅
- [ ] DELETE /tasks/{id}/ ✅
- [ ] GET /tasks/{id}/comments/ ✅
- [ ] POST /tasks/{id}/comments/ ✅
- [ ] GET /categories/ ✅
- [ ] POST /categories/ ✅

### ✅ UI Components
- [ ] Login форма работает
- [ ] Register форма работает
- [ ] Dashboard отображает данные
- [ ] Project List работает
- [ ] Task List работает
- [ ] Task Detail работает
- [ ] Comments работают
- [ ] Все кнопки кликабельны
- [ ] Нет JS ошибок в консоли

### ✅ Error Handling
- [ ] Неправильные credentials показывают ошибку
- [ ] Пустые поля заблокированы
- [ ] API ошибки отображаются
- [ ] Сетевые ошибки обработаны

---

## 8. Полезные DevTools Команды

### Chrome DevTools (F12)

#### Console Tab
```javascript
// Проверить токен
localStorage.getItem('access_token')

// Проверить текущего пользователя
localStorage.getItem('currentUser')

// Очистить localStorage
localStorage.clear()

// Посмотреть все запросы
// Network tab → видите все запросы
```

#### Network Tab
```
1. F12 → Network tab
2. Перезагрузить страницу (F5)
3. Смотреть все запросы к /api/
4. Проверить status коды (200, 201, 404, 401)
5. Посмотреть Request/Response body
```

---

## 9. Полезные Django Команды

```bash
# Просмотр всех URL
python manage.py show_urls

# Проверить код на проблемы
python manage.py check

# Обновить миграции
python manage.py makemigrations
python manage.py migrate

# Создать суперпользователя
python manage.py createsuperuser

# Django shell (для тестирования моделей)
python manage.py shell
```

**В Django shell:**
```python
from django.contrib.auth.models import User
from tasks.models import Project, Task

# Создать пользователя
user = User.objects.create_user('admin', 'admin@example.com', 'admin123')

# Создать проект
project = Project.objects.create(name='Test', owner=user)

# Создать задачу
task = Task.objects.create(title='Test Task', project=project, created_by=user)

# Посмотреть все
Project.objects.all()
Task.objects.all()
```

---

## 10. Логирование и Отладка

### Включить логирование в Django

В `backend/task_manager/settings.py` добавьте:

```python
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'console': {
            'class': 'logging.StreamHandler',
        },
    },
    'root': {
        'handlers': ['console'],
        'level': 'DEBUG',
    },
}
```

### Смотреть логи в консоли Angular

```
Нажмите F12 в браузере
Console tab → видите все ошибки
```

---

## ✅ Всё Протестировано!

Если прошли все сценарии выше, то:
- ✅ Backend работает правильно
- ✅ Frontend работает правильно
- ✅ Интеграция работает
- ✅ Приложение готово к защите!
