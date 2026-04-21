# 🚀 БЫСТРЫЙ СТАРТ - Task Manager

## ⚡ Моментальный Запуск (Рекомендуется)

### Windows
```bash
# Двойной клик на файл:
start-all.bat
```


`

**Результат:**
- ✅ Backend запущен на http://localhost:8000
- ✅ Frontend запущен на http://localhost:4200

---

## 📝 Ручной Запуск

### Терминал 1: Backend

```bash
cd backend
venv\Scripts\activate       # Windows
# или: source venv/bin/activate  # macOS/Linux

python manage.py migrate    # Первый раз только
python manage.py runserver
```

### Терминал 2: Frontend

```bash
cd frontend
npm install                 # Первый раз только
npm start                   # или: ng serve
```

---

## 🧪 Тестирование

Следуйте инструкциям в файле **TESTING.md**

### Быстрый Тест

1. Откройте http://localhost:4200
2. **Register** → Создайте пользователя
3. **Projects** → Создайте проект
4. **Tasks** → Создайте задачу
5. **Logout** → Выход

✅ Если всё работало - приложение готово!

---

## 🔧 Первоначальная Настройка

### Есть ошибка при запуске?

#### Backend проблемы
```bash
# Если ошибка с миграциями:
python manage.py makemigrations
python manage.py migrate

# Если ошибка с пакетами:
pip install -r requirements.txt

# Если ошибка "Port already in use":
python manage.py runserver 8001
```

#### Frontend проблемы
```bash
# Если ошибка с npm:
npm install
npm install -g @angular/cli

# Если ошибка "Port already in use":
ng serve --port 4201
```

---

## 📚 Документация

| Файл | Описание |
|------|---------|
| **README.md** | Описание проекта |
| **SETUP.md** | Полная инструкция установки |
| **TESTING.md** | Как тестировать всё |
| **GITHUB.md** | Git и GitHub инструкции |
| **postman-collection.json** | Коллекция всех API запросов |

---

## ✅ Что Тестировать

### Основной Цикл (5 минут)

```
1. Регистрация (Register)
   ✅ Username, Email, Password введены
   ✅ Перешли на Dashboard
   
2. Создание Проекта (Projects)
   ✅ Проект создан в списке
   
3. Создание Задачи (Tasks)
   ✅ Задача создана в таблице
   
4. Просмотр Задачи (Task Detail)
   ✅ Видны все детали
   
5. Добавление Комментария (Comments)
   ✅ Комментарий появился
   
6. Обновление Статуса (Update)
   ✅ Статус изменился
   
7. Удаление (Delete)
   ✅ Задача удалена
   
8. Выход (Logout)
   ✅ Вернулся на Login
```

---

## 🌐 URLs

| Сервис | URL |
|--------|-----|
| **Frontend** | http://localhost:4200 |
| **Backend API** | http://localhost:8000/api |
| **Django Admin** | http://localhost:8000/admin |
| **API Browse** | http://localhost:8000/api/ |

---

## 🔑 Учётные Данные Для Тестирования

### Суперпользователь (если создали)
```
username: admin
password: admin123
```

### Тестовый Пользователь
```
username: testuser
email: test@example.com
password: testpass123
```

---

## 📲 Postman Тестирование

### Импорт Коллекции

1. Откройте **Postman**
2. Нажмите **Import**
3. Выберите файл: **postman-collection.json**
4. Все эндпоинты загружены!

### Порядок Тестирования

1. **Register** или **Login**
2. Скопируйте `access_token` из ответа
3. В Postman Environments установите `access_token`
4. Тестируйте остальные эндпоинты

---

## 🎯 Требования Выполнены

### ✅ Backend (Django)
- [x] 4+ Models
- [x] Custom Manager
- [x] 2+ ForeignKey relationships
- [x] 2 Serializers.Serializer
- [x] 2+ ModelSerializer
- [x] 2 FBV
- [x] 2 CBV
- [x] JWT Authentication
- [x] Full CRUD
- [x] CORS configured

### ✅ Frontend (Angular)
- [x] Services with HttpClient
- [x] 4+ Click Events
- [x] 4+ Form Controls with [(ngModel)]
- [x] CSS Styling
- [x] 3+ Named Routes
- [x] @for loops
- [x] @if conditionals
- [x] JWT Interceptor
- [x] Login/Logout
- [x] Error Handling

---

## 🐛 Решение Проблем

### Django не запускается
```bash
python manage.py check
python manage.py migrate
```

### Angular не запускается
```bash
npm install -g @angular/cli
npm install
```

### CORS ошибки
Проверьте `settings.py` → `CORS_ALLOWED_ORIGINS`

### Токен не сохраняется
Откройте DevTools (F12) → Application → localStorage

---

## 📞 Быстрая Помощь

| Проблема | Решение |
|----------|---------|
| "Port already in use" | Используйте другой port (8001, 4201) |
| "Module not found" | Установите пакеты (`pip install -r requirements.txt`) |
| "CORS error" | Проверьте backend CORS settings |
| "Unauthorized" | Воспроизведите login, сохраните токен |
| "Database error" | Запустите `python manage.py migrate` |

---

## 🎓 Для Защиты Проекта

1. **Подготовьте демо** (10 минут)
   - Регистрация → Проекты → Задачи
   
2. **Откройте Postman** (3 минуты)
   - Протестируйте API эндпоинты
   
3. **Покажите код**
   - Модели, Views, Компоненты
   
4. **Объясните архитектуру**
   - Django REST API
   - Angular Services
   - JWT Authentication

---

## ✨ Готово!

```
Запустите start-all.bat (Windows) или start-all.sh (macOS/Linux)
↓
Откройте http://localhost:4200
↓
Регистрируйтесь и тестируйте!
↓
Всё работает? ✅ Готово к защите!
```

**Удачи на защите! 🎉**
