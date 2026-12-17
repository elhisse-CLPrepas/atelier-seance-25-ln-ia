@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js est requis. Installez Node.js 24 LTS puis relancez.
  pause
  exit /b 1
)
node scripts/serve-local.mjs
if errorlevel 1 pause
