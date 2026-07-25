@echo off
setlocal
cd /d "%~dp0"
set "PYTHON=C:\Users\qunwe\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe"

powershell -NoProfile -Command "try { if ((Invoke-WebRequest -UseBasicParsing 'http://127.0.0.1:4173/index.html' -TimeoutSec 1).StatusCode -eq 200) { exit 0 } } catch { exit 1 }"
if errorlevel 1 (
  start "Snack Shack Server" /min "%PYTHON%" -m http.server 4173 --bind 127.0.0.1
  timeout /t 2 /nobreak >nul
)

start "" "http://127.0.0.1:4173/index.html"
endlocal
