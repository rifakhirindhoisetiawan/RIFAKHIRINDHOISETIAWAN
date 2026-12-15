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

if not exist "shinigami-api\node_modules" (
  echo [INFO] Install dependency API...
  call npm --prefix shinigami-api install
)
if not exist "shinigami-api\dist\server.js" (
  echo [INFO] Build API...
  call npm --prefix shinigami-api run build
)

echo [1/2] API Shinigami : http://localhost:3000
start "Shinigami API" cmd /c "cd /d %~dp0shinigami-api && node dist\server.js"

echo [2/2] Web app       : http://localhost:8000
start "MyLove Web" cmd /c "cd /d %~dp0 && npx serve . -l 8000"

echo.
echo Alamat laptop di Wi-Fi ini:
ipconfig | findstr /i "IPv4"
echo.
echo Di HP (Chrome, Wi-Fi sama) buka:
echo   http://IP-LAPTOP:8000/shinigami-id/shinigami-id.html
echo Lalu tombol gear di menu, isi API: http://IP-LAPTOP:3000
echo.
pause
