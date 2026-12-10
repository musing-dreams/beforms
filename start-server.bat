@echo off
title Be-Forms Voice Academy Localhost Server
cd /d "%~dp0"
echo ==========================================================
echo Starting Be-Forms Voice Academy on Localhost...
echo URL: http://localhost:5500/
echo ==========================================================
start http://localhost:5500/
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1" -Port 5500
pause
