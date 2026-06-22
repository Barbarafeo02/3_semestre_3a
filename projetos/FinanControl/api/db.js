import { Pool } from 'pg';
//conexão local-PGADMIN
// const BD = new Pool({
//     user: 'postgres',
//     host: 'localhost',
//     password: 'admin',
//     database: 'bd_finan_control_3a',
//     port: 5432
// })
//utilizando banco do supabase
const BD = new Pool({
    connectionString: "postgres://postgres.hfadcpzcyevuhdoixjsz:xg66s7dzxM38tKTi@aws-1-sa-east-1.pooler.supabase.com:5432/postgres",
    ssl:{
        rejectUnauthorized: false
    }
})

const testarConexao = async () =>{
    try{
        const cliente = await BD.connect(); // Realiza a conexão
        console.log('Conexão estabelecida');
        cliente.release(); // Libera a conexão
    }catch(error){
        console.error('Erro ao conectar com o banco', error.message);
    }
}

export {BD, testarConexao}