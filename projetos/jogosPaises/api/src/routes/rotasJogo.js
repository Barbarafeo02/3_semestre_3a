import {Router} from 'express';
import {BD} from '../../db.js';

const router = Router();
router.get('/jogo', async (req, res) => {
    try {
        const comando = `SELECT * FROM questoes`;
        const jogo = await BD.query(comando);
        const todasQuestoes=jogo.rows;
        //validar a condição se existe questoes cadastradas
        if (todasQuestoes.length === 0){
            return res.status(404).json({message: 'Nenhuma questão cadastrada'})
        }
        const indice = Math.floor(Math.random() * todasQuestoes.length);
        const perguntaSorteada = todasQuestoes[indice];
        const opcoes = [

            perguntaSorteada.opcao1, 
            perguntaSorteada.opcao2,
            perguntaSorteada.opcao3,
            perguntaSorteada.opcao4

            ];

        return res.status(200).json({
               imagem: perguntaSorteada.foto,
               opcoes: opcoes,
               resposta: perguntaSorteada.resposta
        })

    } catch (error) {
        return res.status(500).json({ error: "Erro interno ao gerar rodada" + error });
    }
});
export default router
