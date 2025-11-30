# Clasificador de Tareas por Estado Emocional

Aplicación web para gestionar tareas considerando el estado emocional del usuario.

## 🚀 Tecnologías Utilizadas

- **React 19** - Biblioteca de JavaScript para interfaces de usuario
- **Vite 7** - Herramienta de construcción y desarrollo rápido
- **Tailwind CSS 3.4** - Framework de estilos CSS utility-first
- **@dnd-kit** - Librería para funcionalidad drag & drop
- **PostCSS** - Procesador de CSS
- **ESLint** - Herramienta de análisis de código

## 📋 Requisitos Previos

- **Node.js** (versión 18 o superior)
- **npm** (incluido con Node.js)

## ⚙️ Instalación y Configuración

### 1. Clonar o descargar el proyecto

```bash
cd "/ruta/al/proyecto/clasificador-tareas"
```

### 2. Instalar dependencias

```bash
npm install
```

Este comando instalará todas las dependencias necesarias:
- React y React DOM
- Vite y sus plugins
- Tailwind CSS, PostCSS y Autoprefixer
- @dnd-kit para drag & drop
- ESLint y configuración

### 3. Iniciar el servidor de desarrollo

```bash
npm run dev
```

El servidor se iniciará en: **http://localhost:5173/**

## 🔐 Acceso a la Aplicación

### Credenciales de Login

- **Usuario:** `usuario1`
- **Contraseña:** `123`

## 📜 Comandos Disponibles

```bash
# Desarrollo - Inicia servidor de desarrollo con hot reload
npm run dev

# Producción - Construye la aplicación optimizada para producción
npm run build

# Vista previa - Previsualiza la build de producción localmente
npm run preview

# Linting - Analiza el código en busca de errores y problemas de estilo
npm run lint
```

## 🗂️ Estructura del Proyecto

```
clasificador-tareas/
├── src/
│   ├── components/          # Componentes React
│   │   ├── Login.jsx       # Componente de autenticación
│   │   ├── Dashboard.jsx   # Panel principal con Kanban
│   │   ├── TaskColumn.jsx  # Columna de tareas por estado
│   │   ├── TaskCard.jsx    # Tarjeta individual de tarea
│   │   └── TaskForm.jsx    # Formulario para crear tareas
│   ├── App.jsx             # Componente raíz
│   ├── main.jsx            # Punto de entrada de la aplicación
│   └── index.css           # Estilos con directivas de Tailwind
├── public/                  # Archivos estáticos
├── index.html              # HTML principal
├── vite.config.js          # Configuración de Vite
├── tailwind.config.js      # Configuración de Tailwind CSS
├── postcss.config.js       # Configuración de PostCSS
├── eslint.config.js        # Configuración de ESLint
└── package.json            # Dependencias y scripts
```

## 🔧 Configuración Importante

### Tailwind CSS

El proyecto usa **Tailwind CSS v3.4.17**. La configuración está en:

- `tailwind.config.js` - Configuración de Tailwind (content paths, theme, plugins)
- `postcss.config.js` - Configuración de PostCSS para procesar Tailwind
- `src/index.css` - Directivas de Tailwind (@tailwind base, components, utilities)

### Vite

- Puerto por defecto: `5173`
- Hot Module Replacement (HMR) habilitado
- React plugin configurado con Fast Refresh

## 🐛 Solución de Problemas

### El servidor no inicia

```bash
# Verifica que Node.js esté instalado
node --version

# Reinstala las dependencias
rm -rf node_modules
npm install
```

### Los estilos no se cargan

```bash
# Verifica que Tailwind CSS esté instalado correctamente
npm list tailwindcss

# Si es necesario, reinstala Tailwind
npm uninstall tailwindcss
npm install -D tailwindcss@3.4.17

# Reinicia el servidor
npm run dev
```

### Error de puerto en uso

```bash
# Si el puerto 5173 está ocupado, puedes especificar otro puerto
npm run dev -- --port 3000
```

### Limpiar caché y reinstalar

```bash
# Elimina node_modules y archivos de bloqueo
rm -rf node_modules package-lock.json

# Reinstala todo
npm install

# Reinicia el servidor
npm run dev
```

## 🌐 Build para Producción

Para generar una versión optimizada para producción:

```bash
npm run build
```

Esto creará una carpeta `dist/` con los archivos optimizados listos para desplegar.

Para previsualizar la build de producción localmente:

```bash
npm run preview
```

## 📦 Dependencias Principales

### Dependencias de Producción
- `react: ^19.2.0`
- `react-dom: ^19.2.0`
- `@dnd-kit/core: ^6.3.1`
- `@dnd-kit/sortable: ^10.0.0`
- `@dnd-kit/utilities: ^3.2.2`

### Dependencias de Desarrollo
- `vite: ^7.2.4`
- `@vitejs/plugin-react: ^5.1.1`
- `tailwindcss: 3.4.17`
- `postcss: ^8.5.6`
- `autoprefixer: ^10.4.22`
- `eslint: ^9.39.1`

## 📝 Notas Adicionales

- Las credenciales están hardcoded en el componente Login
- Los datos de las tareas se almacenan en memoria (no persisten al recargar)
- La aplicación incluye 4 tareas de ejemplo precargadas
- Soporte completo para drag & drop entre columnas

## 🎯 Funcionalidades

- ✅ Sistema de autenticación con login
- ✅ Vista Kanban con 4 columnas de estados
- ✅ Crear tareas con nombre, descripción y prioridad
- ✅ Drag & drop para mover tareas entre estados
- ✅ Eliminar tareas
- ✅ Diseño responsive

---

**Versión:** 0.1.0  
**Última actualización:** Noviembre 2025

