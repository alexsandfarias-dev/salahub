@echo off
rem Envia as alteracoes ao GitHub, que publica o site.
cd /d "%~dp0"
git add -A
git diff --cached --quiet || git commit -m "Atualiza o SalaHub"
rem Junta o que foi editado direto no site do GitHub, se houver.
git pull --no-rebase --no-edit origin main || (git merge --abort & echo. & echo O mesmo arquivo mudou nos dois lados. Tire um print desta tela. & pause & exit /b 1)
git push -u origin main && (echo. & echo Enviado. Acompanhe em https://github.com/alexsandfarias-dev/salahub/actions) || (echo. & echo O envio falhou. Tire um print desta tela.)
pause
