const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// 📌 Simulación de base de datos en memoria
let usuarios = [
    { id: 1, nombre: 'Hugo', email: 'hugo@example.com', edad: 25 },
    { id: 2, nombre: 'María', email: 'maria@example.com', edad: 30 },
    { id: 3, nombre: 'Pedro', email: 'pedro@example.com', edad: 28 }
];
let siguienteId = 4;

// 📌 Middlewares globales - deben ir antes de las rutas
app.use(express.json({ limit: '10mb' })); // Middleware para manejar JSON con límite de tamaño
app.use(express.urlencoded({ extended: true })); // Middleware para formularios
app.use(express.static('public')); // Servir contenido estático

// Middleware de logging personalizado
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url} - IP: ${req.ip}`);
    next();
});

// 📌 Función auxiliar para validar datos de usuario
const validarUsuario = (usuario) => {
    const errores = [];
    
    if (!usuario.nombre || typeof usuario.nombre !== 'string' || usuario.nombre.trim().length < 2) {
        errores.push('El nombre es requerido y debe tener al menos 2 caracteres');
    }
    
    if (!usuario.email || typeof usuario.email !== 'string' || !usuario.email.includes('@')) {
        errores.push('El email es requerido y debe tener un formato válido');
    }
    
    if (usuario.edad && (typeof usuario.edad !== 'number' || usuario.edad < 0 || usuario.edad > 120)) {
        errores.push('La edad debe ser un número entre 0 y 120');
    }
    
    return errores;
};

// 📌 Ruta principal con mensaje de bienvenida
app.get('/', (req, res) => {
    res.json({
        mensaje: '¡Bienvenido a nuestro servidor Express!',
        version: '1.0.0',
        endpoints: {
            usuarios: '/usuarios',
            usuario_por_id: '/usuarios/:id'
        },
        documentacion: 'API CRUD para gestión de usuarios'
    });
});

// 📌 GET: Obtener todos los usuarios con paginación opcional
app.get('/usuarios', (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        
        const usuariosPaginados = usuarios.slice(startIndex, endIndex);
        
        res.json({
            usuarios: usuariosPaginados,
            total: usuarios.length,
            pagina: page,
            totalPaginas: Math.ceil(usuarios.length / limit)
        });
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

// 📌 GET: Obtener un usuario por ID
app.get('/usuarios/:id', (req, res) => {
    try {
        const usuarioId = parseInt(req.params.id);
        
        if (isNaN(usuarioId)) {
            return res.status(400).json({ error: 'El ID debe ser un número válido' });
        }
        
        const usuario = usuarios.find(u => u.id === usuarioId);
        
        if (!usuario) {
            return res.status(404).json({ error: `Usuario con ID ${usuarioId} no encontrado` });
        }
        
        res.json(usuario);
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

// 📌 POST: Crear un nuevo usuario
app.post('/usuarios', (req, res) => {
    try {
        const errores = validarUsuario(req.body);
        
        if (errores.length > 0) {
            return res.status(400).json({ errores });
        }
        
        // Verificar si el email ya existe
        const emailExiste = usuarios.some(u => u.email === req.body.email);
        if (emailExiste) {
            return res.status(409).json({ error: 'El email ya está registrado' });
        }
        
        const nuevoUsuario = {
            id: siguienteId++,
            nombre: req.body.nombre.trim(),
            email: req.body.email.trim().toLowerCase(),
            edad: req.body.edad || null
        };
        
        usuarios.push(nuevoUsuario);
        
        res.status(201).json({
            mensaje: 'Usuario creado exitosamente',
            usuario: nuevoUsuario
        });
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

// 📌 PUT: Actualizar un usuario por ID
app.put('/usuarios/:id', (req, res) => {
    try {
        const usuarioId = parseInt(req.params.id);
        
        if (isNaN(usuarioId)) {
            return res.status(400).json({ error: 'El ID debe ser un número válido' });
        }
        
        const indiceUsuario = usuarios.findIndex(u => u.id === usuarioId);
        
        if (indiceUsuario === -1) {
            return res.status(404).json({ error: `Usuario con ID ${usuarioId} no encontrado` });
        }
        
        const errores = validarUsuario(req.body);
        
        if (errores.length > 0) {
            return res.status(400).json({ errores });
        }
        
        // Verificar si el email ya existe en otro usuario
        const emailExiste = usuarios.some(u => u.email === req.body.email && u.id !== usuarioId);
        if (emailExiste) {
            return res.status(409).json({ error: 'El email ya está registrado por otro usuario' });
        }
        
        const usuarioActualizado = {
            id: usuarioId,
            nombre: req.body.nombre.trim(),
            email: req.body.email.trim().toLowerCase(),
            edad: req.body.edad || null
        };
        
        usuarios[indiceUsuario] = usuarioActualizado;
        
        res.json({
            mensaje: 'Usuario actualizado exitosamente',
            usuario: usuarioActualizado
        });
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

// 📌 DELETE: Eliminar un usuario por ID
app.delete('/usuarios/:id', (req, res) => {
    try {
        const usuarioId = parseInt(req.params.id);
        
        if (isNaN(usuarioId)) {
            return res.status(400).json({ error: 'El ID debe ser un número válido' });
        }
        
        const indiceUsuario = usuarios.findIndex(u => u.id === usuarioId);
        
        if (indiceUsuario === -1) {
            return res.status(404).json({ error: `Usuario con ID ${usuarioId} no encontrado` });
        }
        
        const usuarioEliminado = usuarios.splice(indiceUsuario, 1)[0];
        
        res.json({
            mensaje: `Usuario con ID ${usuarioId} eliminado exitosamente`,
            usuario: usuarioEliminado
        });
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

// 📌 Middleware para manejar rutas no encontradas
app.use('*', (req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada',
        mensaje: `La ruta ${req.originalUrl} no existe en este servidor`
    });
});

// 📌 Middleware global de manejo de errores
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).json({
        error: 'Error interno del servidor',
        mensaje: 'Algo salió mal en el servidor'
    });
});

// 📌 Iniciar el servidor
app.listen(port, () => {
    console.log(`🚀 Servidor Express ejecutándose en http://localhost:${port}`);
    console.log(`📝 Endpoints disponibles:`);
    console.log(`   GET    / - Página de bienvenida`);
    console.log(`   GET    /usuarios - Obtener todos los usuarios`);
    console.log(`   GET    /usuarios/:id - Obtener usuario por ID`);
    console.log(`   POST   /usuarios - Crear nuevo usuario`);
    console.log(`   PUT    /usuarios/:id - Actualizar usuario`);
    console.log(`   DELETE /usuarios/:id - Eliminar usuario`);
});