@echo off
echo Restarting backend example5...

cd /d D:\LT_Java\example5
echo Stopping any running Java processes on port 8080...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :8080') do taskkill /f /pid %%a 2>nul

echo Starting backend...
mvn spring-boot:run

pause
