// backend/SimpleWeb.js
import { createServer } from "node:http";
import { readFile, appendFile } from "node:fs/promises";

const server = createServer(async (req, res) => {
    // --- 1. Lógica del Logger (appendFile) ---
    const fecha = new Date().toISOString().split('T')[0]; // Obtiene YYYY-MM-DD
    const logMensaje = `[${fecha}] Alguien visitó ${req.url}\n`;
    
    try {
        await appendFile("access.log", logMensaje);
    } catch (err) {
        console.error("Error escribiendo en el log", err);
    }

    // --- 2. Lógica de rutas y métodos ---
    
    // Si la ruta es /users o la raíz /
    if (req.url === "/users" || req.url === "/") {
        
        // Verificamos el método HTTP
        if (req.method === "GET") {
            try {
                // No bloqueamos el Event Loop: usamos readFile asíncrono
                const data = await readFile("./usuarios.json", "utf-8");
                
                res.statusCode = 200;
                res.setHeader("Content-Type", "application/json");
                res.end(data);
            } catch (error) {
                res.statusCode = 500;
                res.setHeader("Content-Type", "text/plain");
                res.end("Error al leer la base de datos de usuarios");
            }
        } 
        // Si el usuario hace un POST
        else if (req.method === "POST") {
            res.statusCode = 405; // Method Not Allowed
            res.setHeader("Content-Type", "text/plain; charset=utf-8");
            res.end("Todavía no aceptamos datos, solo lectura");
        }
        else {
            res.statusCode = 404;
            res.end("Método no soportado");
        }

    } else {
        // Manejo de otras rutas (404)
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/plain");
        res.end("Ruta no encontrada");
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor Pro en http://localhost:${PORT}`);
});