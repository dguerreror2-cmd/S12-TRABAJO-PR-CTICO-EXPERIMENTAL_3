const pool = require("./db");

pool.query("SELECT * FROM usuarios")
    .then(resultado => {
        console.log(resultado.rows);
    })
    .catch(error => {
        console.error(error);
    });