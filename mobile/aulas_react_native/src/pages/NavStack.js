import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native'

// Importando as telas do projeto
import Home from './Home'
import Cadastro from './Cadastro'
import Relatorio from './Relatorio'
import Grafico from './Grafico'
import Login from './Login'
import NavDrawer from './NavDrawer'

// Criando uma constante que cria o estilo de navegação em Stack
const Stack = createNativeStackNavigator();

const NavStack = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName='Login'>
                {/* Em name colocamos o nome da tela que outras telas chamarão */}
                {/* Em component colocamos o componete que queremos renderizar */}
                <Stack.Screen name='Home' component={Home} />
                <Stack.Screen name='Login' component={Login} />
                <Stack.Screen name='Cadastro' component={Cadastro} />
                <Stack.Screen name='Relatorio' component={Relatorio} />
                <Stack.Screen name='Grafico' component={Grafico} 
                    options={{
                        title: 'Tela de Gráfico',
                        // headerShown: false, 
                        headerStyle: { backgroundColor: '#6f2b8c' },
                        headerTintColor: '#0cf',
                        headerTitleAlign: 'center'
                    }}
                />
                <Stack.Screen name='MenuPrincipal' component={NavDrawer} 
                options={{
                    headerShown: false
                }}
                />

            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default NavStack