import express from 'express';
import { BD, testarConexao } from './db.js';
import rotasUsuarios from './src/routes/rotasUsuarios.js';
import rotasDashboard from './src/routes/rotasDashboard.js';
import documentacao from './config/swagger.js'; 
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());

// Rota inicial
app.get('/', async (req, res) => {
    try {
        await testarConexao();
        res.redirect('/swagger');
    } catch (error) {
        res.status(500).json({ erro: "Erro ao conectar no banco", detalhes: error.message });
    }
});

// Utilizando rotas
app.use(rotasUsuarios);
app.use(rotasDashboard);

// Configuração para rodar localmente sem quebrar a Vercel
const porta = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'production') {
    app.listen(porta, () => {
        console.log(`Servidor rodando em http://localhost:${porta}`);
    });
}

// Rota da documentação Swagger UI
app.get('/swagger', (req, res) => {
    res.send(`<!DOCTYPE html>
    <html>
    <head>
        <title>API Ordens de Serviço</title>
        <meta charset="utf-8"/>
        <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist/swagger-ui.css">
    </head>
    <body>
        <div id="swagger-ui"></div>
        <script src="https://unpkg.com/swagger-ui-dist/swagger-ui-bundle.js"></script>
        <script>
            SwaggerUIBundle({
                spec: ${JSON.stringify(documentacao)},
                dom_id: '#swagger-ui'
            })
        </script>
    </body>
    </html>`);
});

// Exporta o app para a Vercel tratá-lo como Serverless Function
export default app;