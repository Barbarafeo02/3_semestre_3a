import {useState} from 'react'
import { View, Text, Image, TextInput, Button, TouchableOpacity, StyleSheet} from 'react-native'
import  Logo from '../../assets/icon.png'
import {LinearGradient} from 'expo-linear-gradient'
import Aula02_Flexbox from './Aula02_Flexbox'
import Hr from './Hr'
export default function Aula02 () {
    const [nome, setNome] = useState ('')
    {/* Botão com controle total de estilização */ }
    <TouchableOpacity>

    </TouchableOpacity>
  return(
     <View>
      <Hr/>
             <Text>Aula 02- Componentes básicos </Text>
               <Text>Conhecendo os principais componentes do React Native </Text>
               {/* inserindo a imagem da internet*/}
               <Image source = {{uri: 'https://picsum.photos/300/200'}} 
               style={{width:300, height: 200}}
               />
                {/* inserindo uma imagem diretamente do caminho do arquivo*/}
                <Image source={require('../../assets/icon.png')}
                  style={{width: 50, height: 50}}
                />
                 {/* inserindo imagem referenciando como componente*/}
                  <Image source={Logo}
                  style={{width: 50, height: 50}}
                    />
                    <TextInput
                    placeholder='Digite seu nome'
                    style={{borderWidth: 1, padding: 10, marginBottom: 10}}
                    onChangeText={setNome}
                    />
                    <Text>  Seu nome é {nome} </Text>
                    {/*Botão com poucas possibilidades de estilização*/}
                   <Button  title='Clique aqui' onPress={() => console.log({nome})}/>

                   <TouchableOpacity
            onPress={() => console.log((nome))}
            style={estilos.botao}>
           
            <Image source={Logo} style={{width:50, height:50}}/>
            <Text style={estilos.botaoTexto}>Botão TouchableOpacity</Text>
        </TouchableOpacity>
        <LinearGradient
              colors={[ 'transparent', 'pink']}
              style={{height: 50}}
        >
        </LinearGradient>

        <Aula02_Flexbox/>
     </View>
  )
}
//utilizando o styleSheet do React Native para que ele converta a estilização para o padrão dos componentes nativos
const estilos = StyleSheet.create({
botao: {padding: 12, borderRadius: 8, alignItems: 'center', backgroundColor: "#fb00d1"},
botaoTexto: {color: '#fff', fontSize: 16, fontWeight: 'bold'}
})
