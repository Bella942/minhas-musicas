
import express from "express";
import cors from "cors";
import mysql2 from "mysql2";
import "dotenv/config";

const app = express();

app.use(express.json());
app.use(cors());

const sql = mysql2.createPool({
    host: process.env.HOST_BANCO,
    user: process.env.USUARIO_BANCO,
    password: process.env.SENHA_BANCO,
    database: process.env.NOME_BANCO
});

// LISTAR MÚSICAS
app.get("/", (request, response) => {

    const comandoSelect = "SELECT * FROM musicas_isabella_c";

    sql.query(comandoSelect, (error, data) => {

        if (error) {
            console.log(error);
            return response.status(500).json(error);
        }

        response.json(data);

    });

});

// CADASTRAR MÚSICA
app.post("/cadastrar", (request, response) => {

    const musica = request.body;

    const comandoInsert = `
        INSERT INTO musicas_isabella_c
        (titulo, artista, genero, ano, duracao)
        VALUES (?, ?, ?, ?, ?)
    `;

    const valores = [
        musica.titulo,
        musica.artista,
        musica.genero,
        musica.ano,
        musica.duracao
    ];

    sql.query(comandoInsert, valores, (error, resultado) => {

        if (error) {
            console.log(error);
            return response.status(500).json(error);
        }

        response.json({
            mensagem: "Música cadastrada com sucesso!"
        });

    });

});

// LIGAR SERVIDOR
app.listen(3000, () => {
    console.log("Servidor online");
});

export default app;
