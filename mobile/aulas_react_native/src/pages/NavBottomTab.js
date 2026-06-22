import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { NavigationContainer } from '@react-navigation/native'

// Importando as telas do projeto
import Home from './Home'
import Cadastro from './Cadastro'
import Relatorio from './Relatorio'
import Grafico from './Grafico'
import Login from './Login'
import NavDrawer from './NavDrawer'
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Fontisto from '@expo/vector-icons/Fontisto';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
// Criando uma constante que cria o estilo de navegação em Stack
const Tab = createBottomTabNavigator();

const NavBotomTab = () => {
    return (
        <NavigationContainer>
            <Tab.Navigator initialRouteName='Login'>
                {/* Em name colocamos o nome da tela que outras telas chamarão */}
                {/* Em component colocamos o componete que queremos renderizar */}
                <Tab.Screen name='Home' component={Home}
                    options={{
                         tabBarIcon: ({size,color}) => <FontAwesome5 name="house-user" size={24} color="black" />
                    }} />
                <Tab.Screen name='Login' component={Login} 
                 options={{
                         tabBarIcon: ({size,color}) =>  <AntDesign name="login" size={24} color="black" /> 
                       
                    }} />
                <Tab.Screen name='Cadastro' component={Cadastro} 
                 options={{
                         tabBarIcon: ({size,color}) => <Fontisto name="person" size={24} color="black" />
                    }} />
                <Tab.Screen name='Relatorio' component={Relatorio} 
                 options={{
                         tabBarIcon: ({size,color}) => <FontAwesome6 name="book" size={24} color="black" /> 
                    }} />
                <Tab.Screen name='Grafico' component={Grafico} 
                    options={{
                       tabBarIcon: ({size,color}) => <MaterialIcons name="graphic-eq" size={24} color="black" />  
                    }}/>
                <Tab.Screen name='MenuPrincipal' component={NavDrawer} 
                options={{
                    headerShown: false
                }}
                />

            </Tab.Navigator>
        </NavigationContainer>
    )
}

export default NavBotomTab