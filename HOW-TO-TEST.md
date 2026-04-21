# 🎬 Как Всё Тестировать - Краткое Руководство

## ⚡ За 2 Минуты - Запуск Всего

### Windows
```bash
# Просто запустите:
start-all.bat
```

### macOS/Linux
```bash
chmod +x start-all.sh
./start-all.sh
```

**Результат:**
- ✅ Backend на http://localhost:8000
- ✅ Frontend на http://localhost:4200

---

## 🧪 За 5 Минут - Быстрая Проверка

### Шаг 1: Регистрация
1. Откройте http://localhost:4200/register
2. Заполните форму любыми данными
3. Нажмите Register
4. ✅ Перешли на Dashboard

### Шаг 2: Создание Проекта
1. Выберите Projects в меню
2. Нажмите "New Project"
3. Введите название: "Test Project"
4. Нажмите Create
5. ✅ Проект в списке

### Шаг 3: Создание Задачи
1. Выберите Tasks в меню
2. Нажмите "New Task"
3. Введите название: "Test Task"
4. Выберите приоритет: High
5. Выберите проект
6. Нажмите Create
7. ✅ Задача в таблице

### Шаг 4: Просмотр и Комментирование
1. Нажмите View на задаче
2. ✅ Видны все детали
3. Введите комментарий: "Good!"
4. Нажмите Add Comment
5. ✅ Комментарий есть

### Шаг 5: Выход
1. Нажмите Logout
2. ✅ На странице Login
3. localStorage очищен

---

## 🌐 За 10 Минут - Postman Тестирование

### Импорт Коллекции
1. Откройте Postman
2. Нажмите Import
3. Выберите файл: postman-collection.json
4. Готово!

### Тестирование по Порядку

| № | Endpoint | Данные | Результат |
|---|----------|--------|-----------|
| 1 | POST /auth/register/ | username, email, password | ✅ access_token |
| 2 | POST /auth/login/ | username, password | ✅ access_token |
| 3 | GET /auth/profile/ | (с токеном) | ✅ user data |
| 4 | POST /projects/ | name, description | ✅ project |
| 5 | GET /projects/ | (с токеном) | ✅ список |
| 6 | POST /tasks/ | title, project_id | ✅ task |
| 7 | GET /tasks/ | (с токеном) | ✅ список |
| 8 | PUT /tasks/1/ | status: in_progress | ✅ updated |
| 9 | POST /tasks/1/comments/ | content | ✅ comment |
| 10 | GET /tasks/1/comments/ | (с токеном) | ✅ список |

---

## ✅ Что Проверить

### Backend Должен Работать
```
✅ python manage.py runserver - запускается
✅ http://localhost:8000/api/ - доступно
✅ http://localhost:8000/admin/ - логин работает
✅ Все эндпоинты ответили
```

### Frontend Должен Работать
```
✅ npm start - компилируется
✅ http://localhost:4200 - открывается
✅ DevTools (F12) - нет красных ошибок
✅ Стили загружаются, вкусно выглядит
```

### Функциональность
```
✅ Регистрация работает
✅ Логин сохраняет токен
✅ Проекты создаются/показываются
✅ Задачи создаются/показываются
✅ Комментарии функционируют
✅ Logout очищает данные
```

---

## 🔍 Где Смотреть Ошибки

### Backend Ошибки
- Консоль при запуске `python manage.py runserver`
- Логи пишутся прямо в консоль терминала

### Frontend Ошибки
- Нажмите F12 в браузере → Console tab
- Red ошибки = проблема
- Yellow предупреждения = OK

### Network Ошибки
- F12 → Network tab
- Смотрите Request/Response
- Status коды: 200=OK, 401=неавторизован, 404=не найдено

---

## 💾 localStorage Отладка

```javascript
// В консоли браузера (F12 → Console):

// Смотреть все данные
localStorage

// Получить токен
localStorage.getItem('access_token')

// Получить пользователя
localStorage.getItem('currentUser')

// Очистить всё
localStorage.clear()
```

---

## 📱 Главные URL

| Адрес | Входит в Приложение? |
|-------|----------------------|
| http://localhost:4200 | ✅ Главная Angular |
| http://localhost:4200/login | ✅ Вход |
| http://localhost:4200/register | ✅ Регистрация |
| http://localhost:4200/projects | ✅ Проекты |
| http://localhost:4200/tasks | ✅ Задачи |
| http://localhost:8000 | ❌ Django (для разработки) |
| http://localhost:8000/api/ | ✅ API |
| http://localhost:8000/admin | ✅ Admin панель |

---

## 🆘 Если Не Работает

### Ошибка: "Port 8000 already in use"
```bash
python manage.py runserver 8001
# Или убейте процесс на 8000
```

### Ошибка: "Port 4200 already in use"
```bash
ng serve --port 4201
```

### Ошибка: "CORS error"
```
Проверьте в Django settings.py одно из значений:
http://localhost:4200
```

### Ошибка: "Module not found"
```bash
cd backend
pip install -r requirements.txt

cd frontend
npm install
```

### Ошибка: "No database"
```bash
cd backend
python manage.py migrate
```

### Ошибка: "401 Unauthorized"
```
1. Нужно залогиниться в Angular
2. Или токен истёк → перелогиниться
3. Или неправильный токен в Postman
```

---

## 🎯 Контрольные Точки

### Чек-лист Перед Защитой

```
┌─────────────────────────────────────┐
│ ВСЕ ДОЛЖНЫ БЫТЬ ЗЕЛЁНЫЕ ✅         │
├─────────────────────────────────────┤
│ ✅ Backend запущен                  │
│ ✅ Frontend запущен                 │
│ ✅ Register работает                │
│ ✅ Login работает                   │
│ ✅ Проекты работают                 │
│ ✅ Задачи работают                  │
│ ✅ Комментарии работают             │
│ ✅ Logout работает                  │
│ ✅ Нет ошибок в консоли             │
│ ✅ Postman коллекция готова         │
│ ✅ Код в Git                        │
│ ✅ README обновлен                  │
└─────────────────────────────────────┘
```

---

## 📊 Быстрое Сравнение: Postman vs Angular

| Операция | Postman | Angular |
|----------|---------|---------|
| Register | POST body JSON | Form с полями |
| Add data | Копировать ID | Автоматически |
| View response | JSON в окне | На странице |
| Ошибка | 401, 404, 500 | Красный alert |
| Token | В environment | localStorage |

**Оба способа тестируют одно и то же!**

---

## 🚀 Типичный Сценарий Тестирования

```
1. Запустить start-all.bat
   ↓
2. Подождать 5 секунд
   ↓
3. Открыть http://localhost:4200
   ↓
4. Register → username, email, password
   ↓
5. Dashboard появился → ✅ работает регистрация
   ↓
6. Projects → Create Project
   ↓
7. Tasks → Create Task → Выбрать проект
   ↓
8. Task Detail → Добавить комментарий
   ↓
9. Logout → На странице Login
   ↓
10. ✅ ВСЁ РАБОТАЕТ!
```

---

## 🎓 Для Преподавателя/Защиты

### Что Показать
1. **Код** - открыть в IDE (models, views, components)
2. **Frontend** - живое приложение (регистрация → проекты → задачи)
3. **Postman** - все API endpoints
4. **Git** - коммиты и история
5. **Документация** - README, SETUP, TESTING

### Что Рассказать
- Архитектура (backend + frontend)
- Аутентификация (JWT tokens)
- Требования (все выполнены)
- Технологии (Django, Angular, DRF)

### Время
- Демо: 5-7 минут
- Q&A: 2-3 минуты
- **Итого: 10 минут максимум**

---

## ⏱️ Шпаргалка по Времени

| Время | Действие |
|-------|----------|
| -60 мин | Финальная проверка кода |
| -30 мин | Запустить оба сервера |
| -15 мин | Протестировать вручную |
| -10 мин | Готовы к защите |
| 0 мин | Начало защиты |
| +5 мин | Демонстрация приложения |
| +10 мин | Показать Postman |
| +12 мин | Ответ на вопросы |

---

## ✨ После Защиты

Если всё прошло успешно:

```bash
# Залить в GitHub
git add .
git commit -m "Final version for defense"
git push origin main

# Опубликовать релиз
git tag -a v1.0.0 -m "Task Manager v1.0.0 - Defense Version"
git push origin v1.0.0
```

---

## 📝 Финальный Совет

> **Проверьте всё дважды перед защитой!**

1. Оба сервера запущены ✅
2. Angular открывается ✅
3. Нет ошибок в консоли (F12) ✅
4. Postman готов ✅
5. Git репо обновлен ✅

**Если всё зелёное - вы готовы!** 🚀

```
🎉 УСПЕШНОЙ ЗАЩИТЫ! 🎉
```
