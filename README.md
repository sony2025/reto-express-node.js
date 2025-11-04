# 🚀 Reto Express.js - API CRUD de Usuarios

Una API REST completa desarrollada con Express.js para la gestión de usuarios con operaciones CRUD.

## 📋 Características

- ✅ Servidor Express.js con rutas RESTful
- ✅ Operaciones CRUD completas (Create, Read, Update, Delete)
- ✅ Validación de datos robusta
- ✅ Manejo de errores profesional
- ✅ Paginación en listados
- ✅ Middleware de logging
- ✅ Servir contenido estático
- ✅ Códigos de estado HTTP apropiados

## 🛠️ Tecnologías

- **Node.js** - Entorno de ejecución JavaScript
- **Express.js** - Framework web para Node.js
- **JavaScript ES6+** - Lenguaje de programación

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js (versión 14 o superior)
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone https://github.com/TU_USUARIO/reto-express-nodejs.git

# Navegar al directorio
cd reto-express-nodejs

# Instalar dependencias
npm install express

# Ejecutar la aplicación
node express.js
```

El servidor se ejecutará en `http://localhost:3000`

## 📚 Endpoints de la API

| Método | Endpoint | Descripción | Ejemplo de Body |
|--------|----------|-------------|-----------------|
| GET | `/` | Información de bienvenida | - |
| GET | `/usuarios` | Obtener todos los usuarios | - |
| GET | `/usuarios/:id` | Obtener usuario por ID | - |
| POST | `/usuarios` | Crear nuevo usuario | `{"nombre": "Juan", "email": "juan@email.com", "edad": 25}` |
| PUT | `/usuarios/:id` | Actualizar usuario | `{"nombre": "Juan Carlos", "email": "juan@email.com", "edad": 26}` |
| DELETE | `/usuarios/:id` | Eliminar usuario | - |

### Ejemplos de uso con curl:

```bash
# Obtener todos los usuarios
curl http://localhost:3000/usuarios

# Obtener usuario por ID
curl http://localhost:3000/usuarios/1

# Crear nuevo usuario
curl -X POST http://localhost:3000/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nombre": "Ana García", "email": "ana@email.com", "edad": 28}'

# Actualizar usuario
curl -X PUT http://localhost:3000/usuarios/1 \
  -H "Content-Type: application/json" \
  -d '{"nombre": "Ana García López", "email": "ana.garcia@email.com", "edad": 29}'

# Eliminar usuario
curl -X DELETE http://localhost:3000/usuarios/1
```

## 🔧 Funcionalidades Avanzadas

### Paginación
```bash
# Obtener usuarios con paginación
curl "http://localhost:3000/usuarios?page=1&limit=2"
```

### Validaciones
- **Nombre**: Requerido, mínimo 2 caracteres
- **Email**: Requerido, formato válido, único
- **Edad**: Opcional, número entre 0 y 120

## 📁 Estructura del Proyecto

```
reto-express-nodejs/
├── express.js          # Archivo principal del servidor
├── express_original.js # Versión original (respaldo)
├── README.md          # Documentación
└── public/            # Contenido estático (crear si es necesario)
```

## 🎯 Objetivos del Reto Completados

- ✅ Servidor Express con mensaje de bienvenida
- ✅ Middleware para manejo de JSON
- ✅ Middleware de logging personalizado
- ✅ Rutas CRUD completas para usuarios
- ✅ Servir contenido estático
- ✅ Manejo profesional de errores
- ✅ Validación de datos
- ✅ Códigos de estado HTTP apropiados

## 👨‍💻 Autor

Desarrollado como parte del reto de Express.js - Node.js

## 📄 Licencia

Este proyecto es de uso educativo.