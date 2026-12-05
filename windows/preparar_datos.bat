@echo off
setlocal
cd /d "%~dp0"
echo KOF02UM PS3 - preparar kofj
echo.
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0preparar_datos.ps1" %*
set CODIGO=%ERRORLEVEL%
echo.
if not "%CODIGO%"=="0" echo El builder termino con error %CODIGO%.
pause
exit /b %CODIGO%
