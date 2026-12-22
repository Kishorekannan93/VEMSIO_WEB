@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 22.13 or later is required. Install Node.js, then run this file again.
  pause
  exit /b 1
)
where npm >nul 2>nul
if errorlevel 1 (
  echo npm is required. Reinstall Node.js with npm enabled, then run this file again.
  pause
  exit /b 1
)

if not exist "client\.env" (
  copy "client\.env.example" "client\.env" >nul
  echo Created client\.env from the example settings.
)
if not exist "server\.env" (
  copy "server\.env.example" "server\.env" >nul
  echo Created server\.env from the example settings.
)

if not exist "node_modules\.bin\concurrently.cmd" (
  echo Installing project dependencies for first run...
  call npm install
  if errorlevel 1 (
    echo Dependency installation failed. Check network access and the npm output above.
    pause
    exit /b 1
  )
)

call npm run check:env
if errorlevel 1 (
  echo Environment validation failed. Review client\.env and server\.env.
  pause
  exit /b 1
)

echo Starting VEMSIO client and API in a terminal window.
start "VEMSIO NEXT" /D "%~dp0" cmd /k "npm run dev"
timeout /t 5 /nobreak >nul
start "" "http://127.0.0.1:5173"
