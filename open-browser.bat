@echo off
ping -n 6 127.0.0.1 >nul
set "CH=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if exist "%CH%" (start "" "%CH%" http://localhost:8790/) else (start "" http://localhost:8790/)
exit
