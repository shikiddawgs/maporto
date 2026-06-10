@echo off
title KID Portfolio - Admin Upload
echo ============================================
echo    KID Portfolio Server
echo    Tunggu sebentar...
echo ============================================
echo.
cd /d "%~dp0"
start http://localhost:3000/admin-portal
npm run dev
pause
