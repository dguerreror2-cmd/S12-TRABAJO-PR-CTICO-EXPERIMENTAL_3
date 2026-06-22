const pool = require("../config/db");

const obtenerUsuarios = async (req, res) => {
    try {
        const resultado = await pool.query(
            "SELECT * FROM usuarios"
        );

        res.json(resultado.rows);
    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};

const crearUsuario = async (req, res) => {
    try {
        const { nombre, correo, contraseña } = req.body;

        const resultado = await pool.query(
            `INSERT INTO usuarios(nombre, correo, contraseña)
             VALUES($1, $2, $3)
             RETURNING *`,
            [nombre, correo, contraseña]
        );

        res.status(201).json(resultado.rows[0]);
    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};

module.exports = {
    obtenerUsuarios,
    crearUsuario
};