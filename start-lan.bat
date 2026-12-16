@echo off
title MyLove - LAN (HP + Laptop)
cd /d %~dp0

echo ========================================
echo  MyLove - akses dari HP (satu Wi-Fi)
echo ========================================
echo.

where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
  echo [ERROR] Node.js tidak ditemukan. Install dari https://nodejs.org
  pause
  exit /b
)

echo Menjalankan web app : http://localhost:8000
start "MyLove Web" cmd /c "cd /d %~dp0 && npx serve . -l 8000"

echo.
echo Alamat laptop di Wi-Fi ini:
ipconfig | findstr /i "IPv4"
echo.
echo Di HP (Chrome, Wi-Fi sama) buka:
echo   http://IP-LAPTOP:8000/index.html
echo.
pause
