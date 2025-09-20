import express from 'express';

// Crear una instancia de express
const app = express();

// Configurar el puerto en el que el servidor escuchara
const PORT = 3000;

// Ruta home
app.get('/', (req, res)=>{
    res.send(`Pagina principal`);
});

// Ruta con parametro
app.get('/user/:id', (req, res)=>{
    const userId = req.params.id;
    res.send(`Usuario ID: ${userId}`);
    console.log(`Usuario ID: ${userId}`);
});

// Ruta con parametro de consulta
// http://localhost:3000/search?edad=30
app.get('/search', (req, res)=>{
    const edad = req.query.edad;
    res.send(`Consultando la edad: ${edad}`);
    console.log(`Consultando la edad: ${edad}`);
});

// Iniciar el servidor
app.listen(PORT, ()=>{
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});