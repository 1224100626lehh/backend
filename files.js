import { writeFile, readFile, access } from "node:fs/promises";
import { constants } from "node:fs";

const ARCHIVO = 'usuarios.json';
const nuevoUsuario = { nombre: "Janja Garnbret", email: "janja@climb.ing" };

async function gestionarUsuarios() {
    try {
        let usuarios = [];

        // 1. SEGURIDAD: Verificar si el archivo existe antes de leer
        try {
            await access(ARCHIVO, constants.F_OK);
            
            // 2. REFACTORIZACIÓN A PROMESAS: Leer archivo de forma asíncrona
            const data = await readFile(ARCHIVO, 'utf-8');
            usuarios = JSON.parse(data);
        } catch (error) {
            console.log("El archivo no existe aún. Creando una lista nueva...");
        }

        // 3. AÑADIR, NO BORRAR: Agregamos el nuevo escalador al array existente
        usuarios.push(nuevoUsuario);

        // Guardar la lista completa actualizada usando Promesas
        await writeFile(ARCHIVO, JSON.stringify(usuarios, null, 2));
        
        console.log("¡Usuario añadido con éxito!");
        console.log("Lista actualizada:", usuarios);

    } catch (err) {
        console.error("Error crítico en la operación:", err);
    }
}

gestionarUsuarios();