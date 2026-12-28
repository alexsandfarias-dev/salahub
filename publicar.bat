@echo off
rem Envia as alteracoes ao GitHub, que publica o site.
cd /d "%~dp0"
git add -A
git diff --cached --quiet || git commit -m "Atualiza o SalaHub"
git push -u origin main && (echo. & echo Enviado. Acompanhe em https://github.com/alexsandfarias-dev/salahub/actions) || (echo. & echo O envio falhou. Tire um print desta tela.)
pause
