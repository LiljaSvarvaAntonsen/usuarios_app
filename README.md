# Aplicación de Usuarios: React + Node.js

**Objetivo:** Mostrar cómo un frontend en React puede comunicarse con un backend en Node.js mediante `fetch` para obtener datos reales y renderizarlos dinámicamente.

## Estructura del proyecto

```bash
ProyectoTrimestre/
│
├─ backend/
│   ├─ api.js
│   └─ package.json
│
└─ frontend/
    └─ usuarios_app/
        ├─ src/
        │   ├─ components/
        │   │   ├─ UserLoader.jsx
        │   │   ├─ LoadButton.jsx
        │   │   └─ UserList.jsx
        │   └─ App.jsx
        └─ package.json
```

## Backend (Node.js + Express)

El backend expone un endpoint que devuelve un listado de usuarios. 

`api.js`

### Corrección del `package.json` del backend

El `package.json` debe tener solo un `"type"`, y debe ser `"module"` para poder usar `import`.

Así debe quedar:

```json
{
  "name": "proyectotrimestre",
  "version": "1.0.0",
  "type": "module",
  "main": "api.js",
  "scripts": {
    "start": "node api.js"
  }
}
```

## Cómo ejecutar el backend

1. Abre una nueva terminal en /backend (`api.js`)
2. Ejecuta:

```bash
npm install
npm start
```

La API estará disponible en:

<http://localhost:3000/api/usuarios>

## Frontend (React + Vite)

El frontend carga los usuarios desde tu API y los muestra en pantalla.

## Cómo ejecutar el frontend

1. Ve a la carpeta:

```bash
cd frontend/usuarios_app
```

2. Ejecuta:

```bash
npm install
npm run dev
```

La app estará disponible en:

<http://localhost:5173/>

## Figma

Enlace:

dev mode:
<https://www.figma.com/design/PRbNxr9GDS9vjEXSCTSgWL/UsuariosApp?node-id=1-164&m=dev&t=eNcy1CPa61RUYWSq-1>

prototipo:
<https://www.figma.com/proto/PRbNxr9GDS9vjEXSCTSgWL/UsuariosApp?node-id=1-164&t=eNcy1CPa61RUYWSq-1> 