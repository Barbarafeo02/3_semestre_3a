import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { NavigationContainer } from '@react-navigation/native'

// Importando as telas do projeto
import Home from './Home'
import Cadastro from './Cadastro'
import Relatorio from './Relatorio'
import Grafico from './Grafico'
import Login from './Login'
import NavDrawer from './NavDrawer'

// Criando uma constante que cria o estilo de navegação em Stack
const Tab = createMaterialTopTabNavigator();

const NavTopTab= () => {
    return (
        <NavigationContainer>
            <Tab.Navigator initialRouteName='Login'>
                {/* Em name colocamos o nome da tela que outras telas chamarão */}
                {/* Em component colocamos o componete que queremos renderizar */}
                <Tab.Screen name='Home' component={Home} />
                <Tab.Screen name='Login' component={Login} />
                <Tab.Screen name='Cadastro' component={Cadastro} />
                <Tab.Screen name='Relatorio' component={Relatorio} />
                <Tab.Screen name='Grafico' component={Grafico} 
                    options={{
                        title: 'Tela de Gráfico',
                        // headerShown: false, 
                        headerStyle: { backgroundColor: '#6f2b8c' },
                        headerTintColor: '#0cf',
                        headerTitleAlign: 'center'
                    }}
                />
                <Tab.Screen name='MenuPrincipal' component={NavDrawer} 
                options={{
                    headerShown: false
                }}
                />

            </Tab.Navigator>
        </NavigationContainer>
    )
}

export default NavTopTab