//Aqui é onde importaremos todas as bibliotecas e componentes igual ao React
import { StatusBar } from 'expo-status-bar';
//todo componente utilizado em React Native precisa ser importado
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    //o componente view é como se fosse a DIV, MAIN, SECTION
    <View style={styles.container}>
      {/*O componente Text é como se fosse o P, H1, H2, H3, SPAN, LABEL */}
      <Text style={styles.titulo}>Hello my world!!</Text>

        <Text>Oi, esse é meu primeiro App!</Text>

       <View style ={{width: "100%"}}>
         <Text style={{color: "#1626ce", fontWeight: "bold", textAlign: 'left'}}>Texto 1</Text>
         <Text style={{fontWeight: "bold", textAlign: "center"}}>Texto 2</Text>
          <Text style={{color: "#ef1f1f", fontWeight: "bold", textAlign: "right"}}>Texto 3</Text>
       </View>
      <StatusBar style="auto" />
    </View>
  );
}
//para fazermos uma estilização utilizamos um objeto e o componente stlylesheet 
//esse objeto é igual fizemos em react 
const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo:{
    fontSize: 20,
  }

});

