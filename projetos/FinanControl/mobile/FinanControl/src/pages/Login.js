import {View, Text, Button, TextInput} from 'react-native';
import { useState } from "react";
import { enderecoServidor } from '../utils'
import AsyncStorage from '@react-native-async-storage/async-storage'
export default function Login ({navigation}) {
    const [email, setEmail] = useState('ricardo2@email.com')
    const [senha, setSenha] = useState('Senha123')
    const [mensagem, setMensagem] = useState('')

    async function botaoEntrar() {
            try {
                if (email == '' || senha == '') {
                    setMensagem('Preencha todos os campos')
                    return
                }
                const login = {
                    "email": email,
                    "senha": senha
                }
    
                const resposta = await fetch(`${enderecoServidor}/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(login)
                })
    
                if (resposta.status == 404) {
                    setMensagem(`Rota não encontrada: ${resposta.url}`)
                    return
                }
    
                const dados = await resposta.json()
                if (resposta.status == 500) {
                    setMensagem(`Erro no servidor: ${dados.message}`);
                    return
                }
                if (resposta.ok) {
                    AsyncStorage.setItem('UsuárioLogado', JSON.stringify(dados))
                    navigation.navigate('MenuDrawer')
                } else {
                    setMensagem('Email ou senha incorretos ❌')
                }
    
            } catch (erro) {
                setMensagem(`Erro ao realizar login: ${erro.message}`)
            }
        }

    return (
        <View>
            <Text>Tela de Login</Text>
            <Text>Email</Text>
            <TextInput type="email" placeholder="Digite seu email"
                value={email} onChangeText={setEmail} />
            
            <Text>Senha</Text>
            <TextInput secureTextEntry={true} placeholder="Digite sua senha"
                value={senha} onChangeText={setSenha} />

            <Button onPress={botaoEntrar} title='Entrar'/>
            <Text style={{ color: 'rgb(242, 146, 229)' }}>{mensagem}</Text>
        </View>
    )
}