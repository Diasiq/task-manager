#!/bin/bash

# Task Manager - Quick Start для macOS/Linux

echo ""
echo "╔════════════════════════════════════════╗"
echo "║     TASK MANAGER - QUICK START         ║"
echo "╚════════════════════════════════════════╝"
echo ""
echo "Запускаю оба сервера в фоне..."
echo ""

# Проверить, находимся ли в главной папке
if [ ! -d "backend" ]; then
    echo "❌ Ошибка: Запустите из папки task-manager"
    echo "Текущая папка: $(pwd)"
    exit 1
fi

# Запустить Backend
echo "▶️  Запуск Django Backend на http://localhost:8000"
cd backend
source venv/bin/activate
python manage.py runserver &
BACKEND_PID=$!

# Подождать
sleep 3

# Запустить Frontend
echo "▶️  Запуск Angular Frontend на http://localhost:4200"
cd ../frontend
npm start &
FRONTEND_PID=$!

echo ""
echo "✅ Оба сервера запускаются!"
echo ""
echo "📍 Backend:  http://localhost:8000"
echo "📍 Frontend: http://localhost:4200"
echo "📍 Admin:    http://localhost:8000/admin"
echo ""
echo "PIDs: Backend=$BACKEND_PID, Frontend=$FRONTEND_PID"
echo ""
echo "Для остановки нажмите Ctrl+C"
echo ""

# Ждать Ctrl+C
wait
