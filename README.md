# Backpack App

Aplicación de gestión de inventarios para juegos de rol con mochilas e inventarios compartidos.

## 🚀 Despliegue en Vercel

### Paso 1: Crear cuenta en Vercel
1. Ve a [vercel.com](https://vercel.com)
2. Regístrate con tu cuenta de GitHub

### Paso 2: Subir el proyecto a GitHub
```bash
# Instalar Git si no lo tienes
# Crear repositorio en GitHub
# Subir el código:
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/backpack-app.git
git push -u origin main
```

### Paso 3: Desplegar en Vercel
1. Ve a [vercel.com/new](https://vercel.com/new)
2. Importa tu repositorio de GitHub
3. Configura:
   - **Framework Preset**: Vite
   - **Root Directory**: backpack-web
   - **Build Command**: npm run build
   - **Output Directory**: dist

### Paso 4: ¡Listo!
Tu app estará disponible en una URL como `https://backpack-app.vercel.app`

## 🎮 Uso

### Para Miembros de la Party
- Accede a la URL del despliegue
- Gestiona tu mochila e inventario
- Agrega items desde el catálogo

### Para el DM (Dungeon Master)
- Accede con `?admin=true` al final de la URL
- Crea nuevos items para el catálogo
- Ve los inventarios de todos los miembros

## 🛠 Desarrollo Local

```bash
npm install
npm run dev
```

## 📋 Características

- ✅ Mochilas compartidas por party
- ✅ Inventarios personales
- ✅ Sistema de items categorizados
- ✅ Vista de admin para DM
- ✅ Interfaz responsive
- ✅ Autenticación anónima
