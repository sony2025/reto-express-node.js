const express = require('express');
const app = express();
const port = 3000;

//Crea un script donde realices lo siguiente:

//📌 Crea un servidor en Express donde configures un mensaje de bienvenida en la ruta principal,
// este servidor tendrá la funcionalidad de un CRUD con usuarios.

app.get('/', (req, res) => {
    res.send('¡Bienvenido a nuestro servidor Express!');
});


// 📌 Crea un middleware para permitir el manejo de datos en formato JSON
//  y configura un Middleware básico de ejemplo.

app.use(express.json());
app.use((req, res, next) => {
    console.log(`Solicitud recibida: ${req.method} ${req.url}`);
    next();
});


//📌 Crea la ruta GET para obtener todos los usuarios.
app.get('/usuarios', (req, res) => {
    res.json([
        { id: 1, nombre: 'Hugo' },
        { id: 2, nombre: 'María' },
        { id: 3, nombre: 'Pedro' }
    ]);
});

//📌 Crea la ruta GET para obtener todos los usuarios.
app.get('/usuarios/:id', (req, res) => {
    const usuarioId = parseInt(req.params.id);
    const usuario = { id: usuarioId, nombre: `Usuario ${usuarioId}` };
    res.json(usuario);
});

//📌 Crea la ruta GET para obtener un usuario por ID.
app.post('/usuarios', (req, res) => {
    const nuevoUsuario = req.body;
    res.status(201).json(nuevoUsuario);
});

//📌 Crea la ruta POST para crear un nuevo usuario.
app.put('/usuarios/:id', (req, res) => {
    const usuarioId = parseInt(req.params.id);
    const usuarioActualizado = req.body;
    usuarioActualizado.id = usuarioId;
    res.json(usuarioActualizado);
});

//📌 Crea la ruta PUT para actualizar un usuario por ID.
app.delete('/usuarios/:id', (req, res) => {
    const usuarioId = parseInt(req.params.id);
    res.json({ mensaje: `Usuario con ID ${usuarioId} eliminado.` });
});

//📌 Crea la ruta DELETE para eliminar un usuario por ID.
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
}); 

//📌 Por último permite la opción de servir contenido estático.
app.use(express.static('public'));