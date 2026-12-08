@echo off
setlocal
if not exist "%~dp0companion\overlay.ps1" (
  echo FEHLER: Bitte die ZIP-Datei zuerst komplett entpacken und Start-Overlay.bat nicht direkt aus dem ZIP-Archiv starten!
  pause
  exit /b 1
)
start "" "%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -STA -File "%~dp0companion\overlay.ps1"
exit /b 0
