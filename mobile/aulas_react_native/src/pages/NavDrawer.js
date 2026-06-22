import { createDrawerNavigator } from '@react-navigation/drawer'
import { NavigationContainer } from '@react-navigation/native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Entypo from '@expo/vector-icons/Entypo';
// Importando as telas do projeto
import Home from './Home'
import Cadastro from './Cadastro'
import Relatorio from './Relatorio'
import Grafico from './Grafico'
import Aula01 from '../components/Aula01'
import Aula02 from '../components/Aula02'
import Aula03 from '../components/Aula03'
import Aula04 from '../components/Aula04'
import Aula05 from '../components/Aula05'
import Aula06 from '../components/Aula06'
import Aula07 from '../components/Aula07'
// Criando uma constante que cria o estilo de navegação em Stack
const Drawer = createDrawerNavigator();

const NavDrawer = () => {
    return (
       // <NavigationContainer>
            <Drawer.Navigator
                screenOptions={{
                    drawerStyle: { backgroundColor: '#c6bef2', width: 340 },
                    drawerLabelStyle: { fontSize: 18 },
                    drawerActiveBackgroundColor: '#e9e9e9',
                    drawerActiveTintColor: '#008069'
                }}
            >
                {/* Em name colocamos o nome da tela que outras telas chamarão */}
                {/* Em component colocamos o componete que queremos renderizar */}
                <Drawer.Screen name='Home' component={Home} 
                    options={{ drawerIcon: ({ size, color }) => <MaterialIcons name="home" size={size} color={color} /> }}
                />
                <Drawer.Screen name='Cadastro' component={Cadastro}
                    options={{ drawerIcon: ({ size, color }) => <MaterialIcons name="login" size={24} color="black" /> }}
                />
                <Drawer.Screen name='Relatorio' component={Relatorio}
                    options={{ drawerIcon: ({ size, color }) => <Entypo name="pencil" size={24} color="black" /> }}
                />
                <Drawer.Screen name='Grafico' component={Grafico}
                    options={{
                        title: 'Tela de Gráfico',
                        // headerShown: false, 
                        headerStyle: { backgroundColor: '#6f2b8c' },
                        headerTintColor: '#0cf',
                        headerTitleAlign: 'center',
                        drawerIcon: ({ size, color }) => <MaterialIcons name="query-stats" size={24} color="black" /> 
                    }}
                />
                 <Drawer.Screen name='Aula01' component={Aula01} 
                    options={{ drawerIcon: ({ size, color }) => <MaterialIcons name="class" size={24} color="black" /> }}
                />
                  <Drawer.Screen name='Aula02' component={Aula02} 
                    options={{ drawerIcon: ({ size, color }) => <MaterialIcons name="class" size={24} color="black" /> }}
                />
                    <Drawer.Screen name='Aula03' component={Aula03} 
                    options={{ drawerIcon: ({ size, color }) => <MaterialIcons name="class" size={24} color="black" /> }}
                />
                    <Drawer.Screen name='Aula04' component={Aula04} 
                    options={{ drawerIcon: ({ size, color }) => <MaterialIcons name="class" size={24} color="black" />}}
                />
                      <Drawer.Screen name='Aula05' component={Aula05} 
                    options={{ drawerIcon: ({ size, color }) =><MaterialIcons name="class" size={24} color="black" /> }}
                />
                       <Drawer.Screen name='Aula06' component={Aula06} 
                    options={{ drawerIcon: ({ size, color }) =><MaterialIcons name="class" size={24} color="black" /> }}
                />
                   <Drawer.Screen name='Aula07' component={Aula07} 
                    options={{ drawerIcon: ({ size, color }) =><MaterialIcons name="class" size={24} color="black" /> }}
                />
            </Drawer.Navigator>
       // </NavigationContainer>
    )
}

export default NavDrawer