# 📋 Task Manager - Полное Описание Проекта

![Task Manager](https://img.shields.io/badge/Angular-17+-red) ![Django](https://img.shields.io/badge/Django-4.2-green) ![Python](https://img.shields.io/badge/Python-3.10+-blue) ![License](https://img.shields.io/badge/License-MIT-yellow)

## 🎯 Что это?

**Task Manager** - полнофункциональное веб-приложение для управления проектами и задачами, разработанное с использованием **Angular** (фронтенд) и **Django REST Framework** (бэкенд).

Приложение реализует все требования KBTU для курсовой работы:
- ✅ 4 модели + custom manager
- ✅ JWT аутентификация
- ✅ 2+ FBV, 2+ CBV
- ✅ CRUD операции
- ✅ Интеграция Angular+Django

---

## 📁 Структура Проекта

```
task-manager/
├── 📖 README.md                 ← Основное описание проекта
├── 🚀 QUICK-START.md            ← НАЧНИТЕ ОТСЮДА!
├── 📝 TESTING.md                ← Полный гайд тестирования
├── 🔧 SETUP.md                  ← Детальная установка
├── 🌐 GITHUB.md                 ← Git и GitHub инструкции
├── 📌 /backend/                 ← Django приложение
│   ├── task_manager/            ← Настройки проекта
│   │   ├── settings.py          ← Configuration + CORS + JWT
│   │   ├── urls.py              ← URL routing
│   │   ├── wsgi.py
│   │   └── asgi.py
│   ├── tasks/                   ← Django app
│   │   ├── models.py            ← 6 моделей + custom manager
│   │   ├── serializers.py       ← 2 Serializer + 2 ModelSerializer
│   │   ├── views.py             ← 2 FBV + 2 CBV + ViewSets
│   │   ├── urls.py              ← API маршруты
│   │   ├── admin.py             ← Django админ интеграция
│   │   └── apps.py
│   ├── manage.py
│   ├── requirements.txt          ← Python зависимости
│   ├── db.sqlite3               ← База данных (автосоздаётся)
│   ├── venv/                    ← Виртуальное окружение
│   └── .gitignore
├── 🎨 /frontend/                ← Angular приложение
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/      ← 6 компонентов
│   │   │   │   ├── login/
│   │   │   │   ├── register/
│   │   │   │   ├── dashboard/
│   │   │   │   ├── project-list/
│   │   │   │   ├── task-list/
│   │   │   │   └── task-detail/
│   │   │   ├── services/        ← 2 сервиса
│   │   │   │   ├── auth.service.ts
│   │   │   │   └── api.service.ts
│   │   │   ├── interceptors/    ← JWT перехватчик
│   │   │   │   └── auth.interceptor.ts
│   │   │   ├── models/          ← TypeScript интерфейсы
│   │   │   │   └── index.ts
│   │   │   ├── guards/          ← Route guards
│   │   │   │   └── auth.guard.ts
│   │   │   ├── app.component.ts ← Root компонент
│   │   │   └── app.routes.ts    ← 3+ именованных маршрута
│   │   ├── styles.css           ← Глобальные стили
│   │   ├── main.ts              ← Bootstrap
│   │   └── index.html
│   ├── package.json             ← Node зависимости
│   ├── angular.json             ← Angular конфигурация
│   ├── tsconfig.json            ← TypeScript конфигурация
│   └── .gitignore
├── 📮 postman-collection.json    ← Все API запросы для Postman
├── ⚙️ start-all.bat              ← Быстрый запуск (Windows)
├── ⚙️ start-all.sh               ← Быстрый запуск (macOS/Linux)
└── .gitignore                   ← Git ignore правила

```

---

## 🚀 Быстрый Старт (2 минуты)

### Вариант 1: Автоматический запуск (РЕКОМЕНДУЕТСЯ)

**Windows:**
```bash
# Двойной клик на файл
start-all.bat
```

**macOS/Linux:**
```bash
chmod +x start-all.sh
./start-all.sh
```

### Вариант 2: Ручной запуск

**Терминал 1 - Backend:**
```bash
cd backend
venv\Scripts\activate          # Windows
# или: source venv/bin/activate  # macOS/Linux

python manage.py migrate       # Первый раз
python manage.py runserver
```

**Терминал 2 - Frontend:**
```bash
cd frontend
npm install                    # Первый раз
npm start
```

**Ожидаемый результат:**
```
✅ Backend: http://localhost:8000
✅ Frontend: http://localhost:4200
✅ Admin: http://localhost:8000/admin
```

---

## 📖 Документация

| Файл | Для Кого | Занимает |
|------|----------|----------|
| **QUICK-START.md** | 🏃 Ленивых | 5 мин |
| **README.md** | 👨‍💼 Менеджеров | 10 мин |
| **SETUP.md** | 🔧 Разработчиков | 20 мин |
| **TESTING.md** | 🧪 QA инженеров | 30 мин |
| **GITHUB.md** | 🌐 Git пользователей | 15 мин |

---

## 🧪 Тестирование

### Быстрый Тест (5 минут)

1. Откройте http://localhost:4200
2. **Register** → Создайте пользователя
3. **Projects** → Создайте проект
4. **Tasks** → Создайте задачу
5. **Просмотр** → Посмотрите детали
6. **Комментарии** → Добавьте комментарий
7. **Logout** → Выйдите

✅ Если всё работало - приложение готово!

### Полное Тестирование

Следуйте пошаговым инструкциям в **TESTING.md** (15 тестовых сценариев).

### Тестирование через Postman

1. Импортируйте `postman-collection.json`
2. Следуйте порядку запросов (Register → Login → Projects → Tasks)
3. Сохраняйте токены и IDs

---

## 🎯 Реализованные Требования

### Backend ✅

**Models (4+):**
- ✅ Project (с owner, created_at, updated_at)
- ✅ Task (с project, category, assigned_to)
- ✅ Category (с color, description)
- ✅ TaskComment (с author, content)
- ✅ Attachment (файлы к задачам)

**Custom Manager:**
- ✅ TaskManager с методами:
  - `get_high_priority_tasks()`
  - `get_tasks_by_user(user)`
  - `get_pending_tasks()`

**Relationships:**
- ✅ Task → Project (ForeignKey)
- ✅ Task → Category (ForeignKey)
- ✅ Task → User (assigned_to)
- ✅ TaskComment → Task (ForeignKey)

**Serializers:**
- ✅ UserSerializer (custom)
- ✅ LoginSerializer (custom)
- ✅ ProjectSerializer (ModelSerializer)
- ✅ TaskSerializer (ModelSerializer)
- ✅ TaskCommentSerializer
- ✅ CategorySerializer

**Views:**
- ✅ login_view (FBV)
- ✅ register_view (FBV)
- ✅ LogoutView (CBV - APIView)
- ✅ CategoryListCreateView (CBV - APIView)
- ✅ ProjectViewSet (автоматические методы)
- ✅ TaskViewSet (автоматические методы)

**Authentication & Security:**
- ✅ JWT tokens (SimpleJWT)
- ✅ Token refresh
- ✅ Permission classes
- ✅ CORS configuration

**API Features:**
- ✅ Full CRUD for Projects
- ✅ Full CRUD for Tasks
- ✅ Comments système
- ✅ Error handling
- ✅ Pagination ready

### Frontend ✅

**Components (6):**
- ✅ Login (с валидацией)
- ✅ Register (с формой)
- ✅ Dashboard (обзор)
- ✅ ProjectList (список проектов)
- ✅ TaskList (таблица задач)
- ✅ TaskDetail (детали + комментарии)

**Services:**
- ✅ AuthService (логин, регистр, логаут)
- ✅ ApiService (все API запросы)

**Features:**
- ✅ JWT HTTP Interceptor
- ✅ Route Guards (AuthGuard)
- ✅ 3+ именованных маршрута
  - `/login`
  - `/register`
  - `/` (dashboard)
  - `/projects`
  - `/tasks`
  - `/tasks/:id`
- ✅ 4+ click events
- ✅ 4+ form controls с [(ngModel)]
- ✅ @for loops (Angular 17+)
- ✅ @if conditionals (Angular 17+)
- ✅ CSS styles (100+ lines)
- ✅ Error handling (alerts)
- ✅ Loading states

---

## 🌐 API Endpoints

| Метод | URL | Описание |
|-------|-----|---------|
| **AUTH** |
| POST | `/api/auth/register/` | Регистрация нового пользователя |
| POST | `/api/auth/login/` | Логин, получить токен |
| POST | `/api/auth/logout/` | Логаут |
| GET | `/api/auth/profile/` | Получить профиль текущего пользователя |
| **PROJECTS** |
| GET | `/api/projects/` | Список проектов текущего пользователя |
| POST | `/api/projects/` | Создать новый проект |
| GET | `/api/projects/{id}/` | Получить проект |
| PUT | `/api/projects/{id}/` | Обновить проект |
| DELETE | `/api/projects/{id}/` | Удалить проект |
| **TASKS** |
| GET | `/api/tasks/` | Список всех задач |
| POST | `/api/tasks/` | Создать задачу |
| GET | `/api/tasks/{id}/` | Получить задачу |
| GET | `/api/tasks/{id}/detail/` | Полные детали задачи |
| PUT | `/api/tasks/{id}/` | Обновить задачу |
| DELETE | `/api/tasks/{id}/` | Удалить задачу |
| **COMMENTS** |
| GET | `/api/tasks/{id}/comments/` | Получить комментарии |
| POST | `/api/tasks/{id}/comments/` | Добавить комментарий |
| **CATEGORIES** |
| GET | `/api/categories/` | Список категорий |
| POST | `/api/categories/` | Создать категорию |

---

## 🔐 Аутентификация

### Поток Аутентификации

```
1. User регистрируется
   ↓
2. System создаёт JWT tokens (access + refresh)
   ↓
3. Frontend сохраняет в localStorage
   ↓
4. HttpInterceptor добавляет token ко всем запросам
   ↓
5. Backend валидирует token
   ↓
6. User получает доступ к данным
```

### Защита Данных

- ✅ Только автор видит свои project'ы
- ✅ Только авторизованные могут создавать
- ✅ Токен автоматически обновляется
- ✅ Logout очищает localStorage

---

## 🧪 Проверка Работы

### Этап 1: Backend

```bash
✅ pip install -r requirements.txt
✅ python manage.py migrate
✅ python manage.py runserver
✅ http://localhost:8000/api/ доступно
✅ http://localhost:8000/admin/ доступно
```

### Этап 2: Frontend

```bash
✅ npm install
✅ npm start
✅ http://localhost:4200 открывается
✅ Нет ошибок в консоли (F12)
```

### Этап 3: Интеграция

```bash
✅ Register работает
✅ Login сохраняет токен
✅ Проекты создаются и отображаются
✅ Задачи работают полностью
✅ Комментарии функционируют
✅ Logout очищает данные
```

---

## 💡 Полезные Команды

### Django

```bash
# Миграции
python manage.py makemigrations
python manage.py migrate

# Сервер
python manage.py runserver [port]

# Admin
python manage.py createsuperuser

# Shell
python manage.py shell
```

### Angular

```bash
# Генерация
ng generate component components/mycomponent
ng generate service services/myservice

# Сервер
ng serve
ng serve --port 4201

# Сборка
ng build
ng build --configuration production
```

### npm/pip

```bash
# Зависимости
npm install
pip install -r requirements.txt

# Обновления
npm update
pip install --upgrade package_name
```

---

## 📊 Архитектура

### Backend Architecture

```
Django REST Framework
├── Settings (CORS, JWT, Apps)
├── URLs (API routes)
├── Models (Database schema)
├── Serializers (Data validation)
├── Views (Business logic)
│   ├── FBV (Login, Register)
│   ├── CBV (Logout, Categories)
│   └── ViewSets (Projects, Tasks)
└── Admin (Management interface)
```

### Frontend Architecture

```
Angular 17+
├── Components (UI)
└── Services (Logic)
    ├── AuthService (JWT)
    ├── ApiService (HTTP)
    └── Interceptor (Token)
├── Guards (Route protection)
├── Models (Interfaces)
└── Styles (CSS)
```

---

## 🎓 Для Защиты Проекта

### Подготовка (15-20 минут)

1. **Presentaion (4 страницы max)**
   - Что это такое
   - Какие используются технологии
   - Какие требования реализованы
   - Демо сценарий

2. **Код готов к показу**
   - Models.py (структура данных)
   - Views.py (бизнес-логика)
   - Serializers.py (валидация)
   - Components (UI)
   - Services (интеграция)

3. **Демо сценарий (5-7 минут)**
   - Регистрация → Dashboard
   - Создание Project → Task
   - Просмотр details → comment
   - Обновление статуса
   - Удаление задачи
   - Logout

4. **Postman Collection**
   - Показать все endpoints
   - Протестировать на живую
   - Объяснить Request/Response

---

## 🚨 Решение Проблем

| Проблема | Решение |
|----------|---------|
| Port 8000 занят | `python manage.py runserver 8001` |
| Port 4200 занят | `ng serve --port 4201` |
| CORS ошибка | Проверьте Django CORS settings |
| Token не работает | `localStorage.clear()` и перелогиньтесь |
| npm ошибка | `npm install`, `npm cache clean --force` |
| Django ошибка | `python manage.py migrate`, `python manage.py check` |
| БД ошибка | `rm db.sqlite3` и заново мигрируйте |

---

## 📞 Контакты

Если возникли вопросы:
1. Проверьте **TESTING.md** и **SETUP.md**
2. Посмотрите консоль (F12) на ошибки
3. Попробуйте перезагрузить серверы
4. Очистите браузер кэш (Ctrl+Shift+Del)

---

## ✨ Что Дальше?

Приложение готово к:
- ✅ Защите проекта
- ✅ Развертыванию (Deploy)
- ✅ Расширению функциональности
- ✅ Добавлению новых features

Возможные улучшения:
- WebSockets для real-time обновлений
- Search и filtering
- файловые attachments
- User permissions и roles
- Dashboard с статистикой
- Экспорт в PDF

---

## 📜 Лицензия

MIT License - используйте свободно для образовательных целей

---

## 🎉 Удачи на защите!

Всё готово. Остаётся только:
1. Запустить `start-all.bat` (или `start-all.sh`)
2. Протестировать в браузере
3. Показать Postman коллекцию
4. Объяснить код

**Проект полностью соответствует всем требованиям KBTU!**

```
██████╗ ███████╗ █████╗ ██████╗ ██╗   ██╗    ████████╗ ██████╗ 
██╔══██╗██╔════╝██╔══██╗██╔══██╗╚██╗ ██╔╝    ╚══██╔══╝██╔═══██╗
██████╔╝█████╗  ███████║██║  ██║ ╚████╔╝        ██║   ██║   ██║
██╔══██╗██╔══╝  ██╔══██║██║  ██║  ╚██╔╝         ██║   ██║   ██║
██║  ██║███████╗██║  ██║██████╔╝   ██║          ██║   ╚██████╔╝
╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═════╝    ╚═╝          ╚═╝    ╚═════╝ 

Let's Ship It! 🚀
```
