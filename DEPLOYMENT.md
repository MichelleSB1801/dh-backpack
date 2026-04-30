# 🚀 Guía de Despliegue - Backpack App

## Opción 1: Vercel (Recomendado - Fácil y Gratuito)

### Paso 1: Instalar Vercel CLI
```bash
npm install -g vercel
```

### Paso 2: Desplegar
```bash
cd backpack-web
vercel
```

Responde las preguntas:
- ¿Quieres configurar y desplegar? → Y
- ¿Cuál es tu proyecto? → backpack-web
- ¿Quieres modificar los ajustes? → N

### Paso 3: ¡Listo!
Tu app estará online. Comparte la URL con tu party.

---

## Opción 2: GitHub + Vercel (Para equipos)

### Paso 1: Crear repositorio en GitHub
1. Ve a [github.com/new](https://github.com/new)
2. Nombre: `backpack-app`
3. Crea el repo

### Paso 2: Subir código
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/backpack-app.git
git push -u origin main
```

### Paso 3: Conectar con Vercel
1. Ve a [vercel.com/new](https://vercel.com/new)
2. Importa tu repo de GitHub
3. Configura:
   - Framework: Vite
   - Directorio raíz: backpack-web
   - Comando build: npm run build
   - Directorio output: dist

---

## 📱 Uso de la App Desplegada

### Para Jugadores:
- URL normal: `https://tu-app.vercel.app`
- Gestionan su mochila e inventario

### Para DM:
- URL admin: `https://tu-app.vercel.app?admin=true`
- Crea items y ve todos los inventarios

### Compartir con la Party:
1. Copia la URL del despliegue
2. Comparte con los miembros
3. El DM usa `?admin=true` para acceder al panel

---

## 🔧 Configuración Adicional

### Variables de Entorno (si cambias Firebase)
Si necesitas cambiar las credenciales de Firebase, crea un archivo `.env`:
```
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
VITE_FIREBASE_PROJECT_ID=tu_project_id
```

### Dominio Personalizado
En Vercel puedes configurar un dominio propio gratis.

---

## 🎯 Ventajas del Despliegue

✅ **Siempre disponible** - No depende de tu PC
✅ **Acceso desde cualquier dispositivo**
✅ **Actualizaciones automáticas** desde Git
✅ **Gratuito** para uso personal
✅ **Rápido** y confiable