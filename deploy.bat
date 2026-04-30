@echo off
echo 🚀 Desplegando Backpack App a Vercel...
echo.

cd /d "%~dp0"

if not exist node_modules (
    echo 📦 Instalando dependencias...
    npm install
)

echo 🏗️  Construyendo aplicación...
npm run build

if %errorlevel% neq 0 (
    echo ❌ Error en el build. Revisa los errores arriba.
    pause
    exit /b 1
)

echo ☁️  Desplegando a Vercel...
vercel --prod

echo.
echo ✅ ¡Despliegue completado!
echo Comparte la URL con tu party.
echo.
pause