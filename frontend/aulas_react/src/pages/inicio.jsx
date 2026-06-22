import { Link,useParams } from 'react-router-dom'

function Inicio() {
    const {nome} = useParams()
    return (
        <div>
            <h1> Bem-vindo ❤️ {nome}</h1>
            <Link to ="/detalhes"> Detalhes </Link>
        </div>
    )
}
export default Inicio