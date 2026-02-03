// backend/SimpleWeb.js
import { createServer } from "node:http";
import fs from "node:fs/promises"; // Importamos para leer usuarios.json

const server = createServer(async (req, res) => {
    // 1. Ruta de Inicio (/)
    if (req.url === "/") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/plain");
        res.end("Hola a todos \n");
    } 
    
    // 2. Ruta de Usuarios (/users) - Aquí leemos tu archivo
    else if (req.url === "/users") {
        try {
            // Leemos el contenido de usuarios.json
            const data = await fs.readFile("./usuarios.json", "utf-8");
            
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(data); // Enviamos el JSON directamente
        } catch (error) {
            res.statusCode = 500;
            res.setHeader("Content-Type", "text/plain");
            res.end("Error al leer la base de datos de usuarios");
        }
    } 
    
    // 3. Manejo de Error (404)
    else {
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/plain");
        res.end("Ruta no encontrada");
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Ejecutando servidor en http://localhost:${PORT}/`);
});