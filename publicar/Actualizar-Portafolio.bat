@echo off
title Actualizar Portafolio de Edison
cd /d "%~dp0.."

echo ============================================
echo   ACTUALIZAR Y PUBLICAR PORTAFOLIO
echo   https://edison-portafolio.web.app
echo ============================================
echo.
echo Los proyectos se leen de:  lib\projects.ts
echo (agrega o edita ahi y vuelve a correr esto)
echo.

if not exist "node_modules" (
  echo Instalando dependencias por primera vez...
  call npm install --no-audit --no-fund
  echo.
)

echo [1/2] Generando la version estatica...
set EXPORT=1
call npm run build
set EXPORT=
echo.

echo [2/2] Publicando en Firebase...
call firebase deploy --only hosting:edison-portafolio --project gestionpro-21ce4
echo.

echo Listo. Abriendo el sitio...
start "" https://edison-portafolio.web.app
echo.
pause
