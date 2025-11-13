import { connection } from '../db/db.js'// tiene que entrar a la carpte que se llama db y que le archivo tambien se llama bd.js, y al esntrar hace la importaciones 

export function obtenerUsuarios(req, res) {  // exporta la respuestas que tiene en los archivos va exportar el llamado obtenerUsuarios

    connection.execute("SELECT * FROM usuarios;", (err, results, fields) => {
        console.log(results);
        res.send(results);
    });
}

export function crearUsuario(req, res) {
    try {
        const { nombre, correo, contrasenia } = req.body;

        if (!nombre || !correo || !contrasenia) {
            return res.status(400).send("Faltan datos");
        }
        connection.execute(
            "INSERT INTO usuarios (nombre, correo, contrasenia) VALUES (?, ?, ?);",
            [nombre, correo, contrasenia],
            (err, results, fields) => {
                if (err) {
                    console.log(err)
                    res.status(500).send("Error al crear el usuario")
                } else {
                    res.send("Usuario creado correctamente");
                }
            }
        );
    } catch (err) {
        console.error("Error al crear usuario", err);
        res.status(500).send("Error al crear usuario");
    }
}

