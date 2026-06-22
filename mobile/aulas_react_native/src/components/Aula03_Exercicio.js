import {View, Text, FlahList} from 'react-native'
import Hr from './Hr'
import { FlatList } from 'react-native-web'

const Aula03_Exercicios = () => {
    //definindo um vetor de turmqw com fonte de dados para lista
    const notas = [
        {id:1, materia:'Matemática', nome: 'IsacLindo', media: 10, faltas:0},
        {id:2, materia: 'Física', nome: 'MariaDiva', media: 10, faltas:7},
        {id:3, materia: 'Português', nome: 'Gonçalves', media: 10, faltas:5},
        {id:4, materia: 'Inglês', nome: 'Livia', media: 10, faltas:2}
    ]
        const exibirItensListaAluno = ( { item} ) =>(
           <View style={{flexDirection: 'row', justifyContent:'space-between', padding: 10}}>
            <Text>Materia: {item.materia}</Text>
              <Text>Média: {item.media}</Text>
               <Text>Falta: {item.faltas}</Text>
              <Text>Id: {item.id}</Text>
           </View>
        )

    return (
        <View>
            <Hr/>
        
                {/*Boletim */}
                <Text style= {{textAlign: 'center', fontSize: 20, fontWeight: 'bold'}}>
                   BOLETIM SESI
                </Text>
                    <FlatList
                data={notas} //Passando vetor de turmas para o Flat como props
                renderItem= {exibirItensListaAluno} //Função que desenha os itens
                keyExtractor={(item) => item.id}  //Função que gerencia as chaves únicas da lista 
                />

        </View>
    )
}

export default Aula03_Exercicios