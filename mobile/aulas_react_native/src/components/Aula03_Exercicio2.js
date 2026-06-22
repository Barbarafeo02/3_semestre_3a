import { View, Text, FlatList, Image } from "react-native";
import Hr from "./Hr";

const Aula03_Exercicios2 = () => {
    //definindo um vetor de turmas como fonte dados para lista
    const produtos = [
        { id: 1, foto: 'https://m.media-amazon.com/images/I/618Bb+QzCmL._AC_SX679_.jpg' , nome: 'Iphone 14 Pro Max', preco: 9999.99, categoria: 'Smartphone', estoque: 10},
        { id: 2, foto: 'https://benchpromos.com.br/_next/image?url=https%3A%2F%2Fsamsungbrshop.vtexassets.com%2Farquivos%2Fids%2F222096-1200-auto%3Fv%3D638310012670400000%26width%3D1200%26height%3Dauto%26aspect%3Dtrue&w=640&q=75' , nome: 'Samsung Galaxy S23', preco: 8999.99, categoria: 'Smartphone', estoque: 5},
        { id: 3, foto: 'https://brastemp.vtexassets.com/arquivos/ids/263410-1200-auto?v=638950296875200000&width=1200&height=auto&aspect=true' , nome: 'Geladeira Bosta', preco: 2999.99, categoria: 'Eletrodomésticos', estoque: 20},
    ]
   
    const exibirListaProdutos = ({item}) =>  (
        <View style={{flexDirection: 'row', justifyContent: 'space-between', padding: 10}}>
            <Text>{item.id}</Text>
            <Image style={{width: 100, height: 100}} source={{uri: item.foto}} />
            <Text>nome:{item.nome}</Text>
            <Text>preço:{item.preco}</Text>
            <Text>categoria:{item.categoria}</Text>
            <Text>estoque:{item.estoque}</Text>
        </View>
    )
   
    return (
        <View>

            <Text>Lista de produtos usando FlatList:</Text>

            <FlatList
                data={produtos}
                renderItem={exibirListaProdutos}
                keyExtractor={(item) => item.id}
            />
            <Hr />

        </View>
    )
}

export default Aula03_Exercicios2