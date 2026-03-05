import { Text, TouchableOpacity, ActivityIndicator } from 'react-native'
import React from 'react'
import { useScale } from '../../hooks/useScale'
import * as SecureStore from 'expo-secure-store';
import { Login } from '../../api/methods/login/login';
import { observer } from 'mobx-react-lite';
import { navigationReset } from '../../navigation/utils/navigate';
import { alertHandler } from '../../network/alertHandler';
import { checkNetwork } from '../../network/checkNetwork';

const LoginButton = ({ phone, password, setErrorMessage, setThinking, thinking }: any) => {

    const { s, vs, isTablet } = useScale();

    const login = async() => {

        setErrorMessage(null)

        const rawPhone = phone.replace(/\D/g, ''); 

        if (!rawPhone || rawPhone.length !== 12) {
            setErrorMessage('Введите корректный номер телефона (+998XXXXXXXXX)');
            return;
        }
        
        if (!password) {
            setErrorMessage('Введите пароль');
            return;
        }

        try {
            
            const network = await checkNetwork()
            if (!network) { alertHandler(); return; }
            
            setThinking(true)
            const response = await Login(rawPhone, password);
            const token = response?.data?.access_token;
            if (token) {
                await SecureStore.setItemAsync('token', token);
                navigationReset("Main")
            } else {
                throw new Error('Токен не получен с сервера');
            }
        } catch (e) {
            console.log(e?.response?.data)
            setErrorMessage(e?.response?.data?.message)
        } finally {
            setThinking(false)
        }
    }

    return (
        <TouchableOpacity onPress={(!phone || !password ) ? () => {} : () => login()} style={{ width: '100%', height: isTablet? vs(45) : s(45), opacity: !phone || !password ? 0.5 : 1, backgroundColor: '#0181ff', borderRadius: 15, justifyContent: 'center', alignItems: 'center' }}>
            
            {thinking ? (
                <ActivityIndicator size="small" color="#fff" />
            ) : (
                <Text style={{ color: 'white', fontWeight: '600', fontSize: isTablet? vs(16) : vs(14) }}>Войти</Text>
            )}
            
        </TouchableOpacity>
    )
}

export default observer(LoginButton);