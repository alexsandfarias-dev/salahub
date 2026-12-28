@echo off
rem Instala o que faltar e abre o SalaHub no navegador.
cd /d "%~dp0"
where node >nul 2>nul || (echo O Node.js nao foi encontrado. Instale em https://nodejs.org e tente de novo. & pause & exit /b 1)
call npm install || (echo. & echo A instalacao falhou. Tire um print desta tela. & pause & exit /b 1)
call npm run dev -- --open
pause
