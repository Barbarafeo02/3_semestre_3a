import { View, Text, FlahList } from 'react-native'
import Hr from './Hr'
import { FlatList } from 'react-native-web'
import Aula03_Exercicio from './Aula03_Exercicio'

const Aula03 = () => {
    //definindo um vetor de turmqw com fonte de dados para lista
    const turmas = [
        { id: 1, turma: '3°ano A', pg: 10 },
        { id: 2, turma: '3°ano B', pg: 8 },
        { id: 3, turma: '2°ano A', pg: 6 },
        { id: 4, turma: '2°ano B', pg: 2 }
    ]
    const exibirItensLista = ({ item }) => (
        <Text> {item.turma}</Text>
    )

    const exibirItensListaInterclasse = ({ item }) => (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 10 }}>
            <Text>Turma: {item.turma}</Text>
            <Text>Pontos: {item.pg}</Text>
        </View>
    )
    
    return (
        <View>
            <Hr />
            <Text> Aula 03- Listas com FlatList</Text>
            <Text> Aprendedo a manipular lista em React Native</Text>
            <Hr />
            <Text> Lista de turmas</Text>
            {
                turmas.map((linha) => (
                    <Text key={linha.id}>{linha.turma}</Text>
                ))

            }
            <Text>Lista FlahList</Text>
            {/* Componente FlatLista para exibir dados.Este componente é mais otimizado e ediciente par aexibição de listas*/}
            <FlatList
                data={turmas} //Passando vetor de turmas para o Flat como props
                renderItem={exibirItensLista} //Função que desenha os itens
                keyExtractor={(item) => item.id}  //Função que gerencia as chaves únicas da lista 
            />
            <Hr />
            {/*Classificaçãodo interclasse do sesi */}
            <Text style={{ textAlign: 'center', fontSize: 20, fontWeight: 'bold' }}>
                Interclasse SESI 2026
            </Text>
            <FlatList
                data={turmas} //Passando vetor de turmas para o Flat como props
                renderItem={exibirItensListaInterclasse} //Função que desenha os itens
                keyExtractor={(item) => item.id}  //Função que gerencia as chaves únicas da lista 
            />

            <Aula03_Exercicio />
        </View>
    )
}

export default Aula03