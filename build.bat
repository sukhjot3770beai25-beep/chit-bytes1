@echo off
REM TURNS THE .jsx FILES INTO NORMAL .js FILES (needs Node.js installed)
cd /d "%~dp0"
set BABEL_DIR=%TEMP%\chit-bytes-babel
if not exist "%BABEL_DIR%\node_modules\@babel\standalone" call npm install --prefix "%BABEL_DIR%" @babel/standalone@7.26.10 --no-audit --no-fund
node build.js "%BABEL_DIR%\node_modules\@babel\standalone"
pause
