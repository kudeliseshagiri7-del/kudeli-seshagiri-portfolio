@echo off
setlocal
cd /d "%~dp0"
where npm.cmd >nul 2>&1
if errorlevel 1 (
  echo Install Node.js 22 or 24 with npm and reopen this file.
  pause
  exit /b 1
)
if not exist "node_modules\.bin\vite.cmd" (
  echo Setting up the portfolio for the first time. Internet is required.
  call npm.cmd ci --no-audit --no-fund
  if errorlevel 1 (
    echo Installation failed. Check the messages above.
    pause
    exit /b 1
  )
)
echo Click Edit Portfolio in your browser. Keep this window open while editing.
call npm.cmd run dev -- --open
if errorlevel 1 pause
