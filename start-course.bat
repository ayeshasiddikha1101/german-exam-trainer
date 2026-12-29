@echo off
rem Opens the course in Chrome. Keep this small black window open while you study.
cd /d "%~dp0"
start "" /min open-browser.bat
python server.py
if errorlevel 1 pause
