@echo off
title Lancement du Projet Academique

echo ===================================================
echo     Demarrage de l'API Backend (Django)
echo ===================================================
start "Backend Django" cmd /k "cd Backend && .\venv\Scripts\activate.bat && python manage.py runserver"

echo.
echo ===================================================
echo     Demarrage du Frontend (Angular)
echo ===================================================
start "Frontend Angular" cmd /k "cd Frontend && npm start"

echo.
echo Les deux serveurs sont en cours de demarrage dans de nouvelles fenetres !
echo - Le backend sera disponible sur : http://127.0.0.1:8000
echo - Le frontend sera disponible sur  : http://localhost:4200
echo.
pause
