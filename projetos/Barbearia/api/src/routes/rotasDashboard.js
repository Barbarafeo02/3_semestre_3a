import { Router } from "express";
import { BD } from "../../db.js";
import { autenticarToken } from "../middlewares/autenticacao.js"; 

const router = Router();

router.get('/dashboard', async (req, res) => {
    try {
        
        const queryResumo = `
           SELECT 
        COALESCE(SUM(CASE WHEN a.status = 'Confirmado' THEN s.preco ELSE 0 END), 0) as faturamento_total,
        COUNT(CASE WHEN a.status = 'Confirmado' THEN 1 END) as total_confirmados,
        COUNT(CASE WHEN a.status = 'Cancelado' THEN 1 END) as total_cancelados
    FROM agendamentos a
    INNER JOIN servicos s ON a.id_servico = s.id_servico -- JOIN adicionado para acessar o preço
    WHERE DATE_TRUNC('month', a.data_hora) = DATE_TRUNC('month', CURRENT_DATE); -- Ajustado para data_hora
        `;
        const resResumo = await BD.query(queryResumo);

      
        const queryServicos = `
       SELECT 
        s.nome AS nome_servico, 
        COUNT(a.id_agendamento) AS quantidade
    FROM agendamentos a
    INNER JOIN servicos s ON a.id_servico = s.id_servico
    WHERE DATE_TRUNC('month', a.data_hora) = DATE_TRUNC('month', CURRENT_DATE)
    GROUP BY s.nome
    ORDER BY quantidade DESC;
        `;
        const resServicos = await BD.query(queryServicos);

      
        const queryProximos = `
                SELECT 
        a.data_hora AS data_agendamento,
        u.nome AS nome_cliente, -- Corrigido de c.nome para u.nome
        s.nome AS nome_servico
    FROM agendamentos a
    INNER JOIN servicos s ON a.id_servico = s.id_servico
    INNER JOIN usuarios u ON a.id_cliente = u.id_usuario -- Aqui você usou 'u'
    WHERE a.data_hora >= CURRENT_TIMESTAMP 
      AND a.status = 'Confirmado' 
    ORDER BY a.data_hora ASC;
        `;
        const resProximos = await BD.query(queryProximos);

     
        const queryFidelidade = `
         SELECT 
        u.nome AS nome_cliente,
        COUNT(a.id_agendamento) AS vezes_frequentou,
        COALESCE(SUM(s.preco), 0) AS total_gastos
    FROM agendamentos a
    INNER JOIN usuarios u ON a.id_cliente = u.id_usuario
    INNER JOIN servicos s ON a.id_servico = s.id_servico
    WHERE a.status = 'Confirmado' -- Conta apenas os agendamentos realizados
    GROUP BY u.nome
    ORDER BY vezes_frequentou DESC, total_gastos DESC; -- Mostra os mais fiéis no topo
        `;
        const resFidelidade = await BD.query(queryFidelidade);

    
        const dadosDashboard = {
            resumoMesAtual: resResumo.rows[0] || { faturamento_total: 0, total_confirmados: 0, total_cancelados: 0 },
            servicosMaisProcurados: resServicos.rows,
            proximosAgendamentos: resProximos.rows,
            fidelidadeClientes: resFidelidade.rows
        };

        return res.status(200).json(dadosDashboard);

    } catch (error) {
        console.error("Erro ao carregar o dashboard:", error);
        return res.status(500).json({ error: "Erro interno no servidor ao consolidar dados." });
    }
});

export default router;