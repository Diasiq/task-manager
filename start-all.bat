@echo off
REM ==========================================
REM Task Manager - быстрый запуск обоих серверов
REM ==========================================

echo.
echo ╔════════════════════════════════════════╗
echo ║     TASK MANAGER - QUICK START         ║
echo ╚════════════════════════════════════════╝
echo.
echo Запускаю оба сервера...
echo.

REM Проверить, находимся ли в главной папке
if not exist "backend" (
    echo ❌ Ошибка: Запустите из папки task-manager
    echo Текущая папка: %cd%
    pause
    exit /b 1
)

REM Запустить Backend в новом окне
echo ▶️  Запуск Django Backend на http://localhost:8000
start "Task Manager Backend" cmd /k "cd backend && venv\Scripts\activate && python manage.py runserver"

REM Подождать немного
timeout /t 3 /nobreak

REM Запустить Frontend в новом окне
echo ▶️  Запуск Angular Frontend на http://localhost:4200
start "Task Manager Frontend" cmd /k "cd frontend && npm start"

echo.
echo ✅ Оба сервера запускаются!
echo.
echo 📍 Backend:  http://localhost:8000
echo 📍 Frontend: http://localhost:4200
echo 📍 Admin:    http://localhost:8000/admin
echo.
echo Закройте окна когда закончите
echo.
pause
