@echo off
setlocal
cd /d "%~dp0"

echo [1/2] Kompiliere SPACE GAME Credit Companion (Self-Contained .NET 8 Single-File EXE)...
dotnet publish "desktop\SpaceGameCompanion.csproj" -c Release -r win-x64 --self-contained true -o "desktop\publish"
if errorlevel 1 (
  echo.
  echo FEHLER beim Bauen der EXE. Pruefe ob das .NET 8 SDK und Internet fuer NuGet-Restore verfuegbar sind.
  pause
  exit /b 1
)

echo [2/2] Kopiere SpaceGameCompanion.exe ins Hauptverzeichnis...
copy /y "desktop\publish\SpaceGameCompanion.exe" "SpaceGameCompanion.exe" >nul
if errorlevel 1 (
  echo FEHLER: SpaceGameCompanion.exe konnte nicht kopiert werden (laeuft das Programm noch?).
  pause
  exit /b 1
)

echo.
echo Fertig! SpaceGameCompanion.exe ist eigenstaendig lauffaehig (ohne .NET-Installation). Starte sie per Doppelklick.
exit /b 0
