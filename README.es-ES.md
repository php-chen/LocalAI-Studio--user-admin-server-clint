# Local Admin Server Client

[**English**](README.md) | [**简体中文**](README.zh-CN.md) | [**日本語**](README.ja-JP.md) | [**한국어**](README.ko-KR.md) | [**Français**](README.fr-FR.md) | [**Deutsch**](README.de-DE.md) | [**Back to Home**](README.md)

---

## 📋 Introducción del Proyecto

Este es un proyecto frontend de sistema de gestión de backend moderno basado en React + TypeScript + Vite, que proporciona soporte completo de funcionalidades de backend para LocalAI Studio, incluyendo gestión de usuarios, gestión de obras, gestión de puntos, gestión de tareas y más.

## 🛠️ Stack Tecnológico

- **Framework**: React 19 + TypeScript
- **Herramienta de Compilación**: Vite
- **Librería de Componentes UI**: Ant Design 6
- **Estilos**: Tailwind CSS
- **Enrutamiento**: React Router DOM 7
- **Cliente HTTP**: Axios
- **Calidad de Código**: ESLint

## ✨ Funcionalidades

### 🔐 Sistema de Autenticación de Usuarios
- Inicio de Sesión Seguro: Cifrado de contraseña RSA-OAEP
- Protección Captcha: Prevenir ataques de fuerza bruta
- Gestión de Tokens: Mecanismo de actualización automática
- Control de Permisos: Protección de rutas privadas
- Registro de Usuarios

### 📊 Gestión de Backend
- **Panel de Control**: Resumen de datos
- **Gestión de Usuarios**: Operaciones CRUD completas
- **Gestión de Obras**: Vista previa de imágenes/videos, descarga de archivos
- **Gestión de Puntos**: Gestión de puntos de usuario
- **Gestión de Tareas**: Seguimiento de estado de tareas
- **Configuración de Modelos AI**: Gestión de parámetros de modelo
- **Configuración**: Configuración del sistema

### 🎨 Funcionalidades UI
- Diseño Responsivo: Adaptarse a varios tamaños de pantalla
- UI Moderna: Basada en Ant Design
- Asignación de Estado: Códigos de estado en inglés a visualización en chino
- Truncamiento Inteligente: Truncamiento automático de IDs y UUIDs largos
- Copia con Un Clic: Hacer clic para copiar el contenido completo

## 📁 Estructura del Proyecto

```
user-admin-server-clint/
├── public/                # Activos estáticos
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── api/              # Relacionado con API
│   │   ├── axios.ts      # Configuración de instancia Axios
│   │   └── openapi.json  # Documentación API
│   ├── components/       # Componentes comunes
│   │   ├── Header.tsx    # Navegación de encabezado
│   │   ├── Layout.tsx    # Componente de diseño
│   │   └── Sidebar.tsx   # Barra lateral
│   ├── pages/            # Componentes de página
│   │   ├── Dashboard.tsx # Página de inicio
│   │   ├── Login.tsx     # Página de inicio de sesión
│   │   ├── Register.tsx  # Página de registro
│   │   ├── Users.tsx     # Gestión de usuarios
│   │   ├── Works.tsx     # Gestión de obras
│   │   ├── Points.tsx    # Gestión de puntos
│   │   ├── Tasks.tsx     # Gestión de tareas
│   │   ├── AIModels.tsx  # Configuración de modelos AI
│   │   └── Settings.tsx  # Configuración
│   ├── routes/           # Configuración de rutas
│   │   └── index.tsx
│   ├── utils/            # Funciones de utilidad
│   │   └── passwordEncryptor.ts # Utilidad de cifrado de contraseñas
│   ├── App.tsx           # Componente raíz
│   └── main.tsx          # Archivo de entrada
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Inicio Rápido

### Requisitos
- Node.js >= 18
- pnpm >= 8

### Instalar Dependencias
```bash
pnpm install
```

### Modo de Desarrollo
```bash
pnpm dev
```

### Compilar para Producción
```bash
pnpm build
```

### Vista Previa del Resultado de Compilación
```bash
pnpm preview
```

### Limpiar Código
```bash
pnpm lint
```

## 📡 Configuración API

El proyecto usa `/api` como ruta base, configurada en `src/api/axios.ts`:

```typescript
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  withCredentials: true,
});
```

Para modificar la dirección del backend, actualice la configuración de `baseURL`.

## 🔧 Configuración

### Configuración Vite
- Puerto del servidor de desarrollo: Predeterminado 5173
- Proxy: Configurar proxy API en `vite.config.ts`

### Variables de Entorno
Cree archivos `.env`, `.env.development`, `.env.production` para configurar variables de entorno.

## 📝 Guía de Desarrollo

### Añadir Nuevas Páginas
1. Cree un nuevo componente de página en `src/pages/`
2. Añada configuración de ruta en `src/routes/index.tsx`
3. (Si es necesario) Añada menú de navegación en `src/components/Sidebar.tsx`

### Realizar Llamadas API
Use la instancia `api` exportada desde `src/api/axios.ts` para solicitudes HTTP:

```typescript
import api from '../api/axios';

const response = await api.get('/your-endpoint');
```

## 📄 Licencia

[MIT License](LICENSE)

## 🤝 Contribuir

¡Issues y Pull Requests son bienvenidos!

## 📮 Contacto

Si tiene alguna pregunta, contáctenos por:
- Enviando un Issue
- Enviando un correo electrónico

---

## 🌍 Otros Idiomas

- [English](README.md)
- [简体中文](README.zh-CN.md)
- [日本語](README.ja-JP.md)
- [한국어](README.ko-KR.md)
- [Français](README.fr-FR.md)
- [Deutsch](README.de-DE.md)

---

[**Back to Top ↑**](#local-admin-server-client)
