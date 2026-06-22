import { estilos } from "../style/Estilos"
import { Link , useNavigate} from 'react-router-dom'
const Aula14 = () => {
    const navigate = useNavigate ()
    return (
        <div style={estilos.cardAula}>
            <h2>Aula 14 - React Router - Navegação em React </h2>
            <h3>Navegação com Link</h3>
           <hr />
        <Link to='\' >Página Principal</Link>
        <hr />
        <Link to='sobre' >Página Sobre</Link>
         <hr />
        <Link to='NotFound' >Página não encontrada</Link>
        <h3>Navegação com programação com useNavigate</h3>
        <button onClick={() => navigate('/sobre')}>Sobre</button>

        <h3>Rotas dinâmicas / Rotas com parâmetros (useParams) </h3>
        <button onClick={() => navigate('/Perfil/Douglas')}>Perfil de Douglas</button>
         <button onClick={() => navigate('/Perfil/Ricardo')}>Perfil de Ricardo</button>

          <h3>Navegação com Link-exercício</h3>
           <hr />
        <Link to='/inicio' >Início</Link>
        <hr />
        <Link to='/detalhes' >Detalhes</Link>
         <hr />
        <Link to='/contato' >Contato</Link>
          <hr />
         <Link to='/filme/:Barbie'>Filmes</Link>
        </div>
    )
}
export default Aula14