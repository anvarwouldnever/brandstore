import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useScale } from '../hooks/useScale'
import { SafeAreaView } from 'react-native-safe-area-context'
import * as SplashScreen from 'expo-splash-screen';
import Inputs from './Login/Inputs'
import LoginButton from './Login/LoginButton'

const LoginScreen = () => {

    const { s, vs, isTablet } = useScale()

    const [phone, setPhone] = useState<string>('+998 ');
    const [password, setPassword] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [thinking, setThinking] = useState<boolean>(false);

    useEffect(() => {
        SplashScreen.hideAsync();
    }, [])

    return (
        <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: vs(30), backgroundColor: '#EFEEFC' }}>

            <Text style={{ fontSize: vs(22), fontWeight: '600' }}>Авторизация</Text>

            <View style={{ width: '100%', height: 'auto', marginBottom: vs(130), rowGap: vs(25) }}>

                <Inputs setPhone={setPhone} setPassword={setPassword} errorMessage={errorMessage} setErrorMessage={setErrorMessage} phone={phone} />

                {errorMessage && <Text style={{color: '#EB265D', textAlign: 'center'}}>{errorMessage}</Text>}
                
                <LoginButton phone={phone} password={password} setErrorMessage={setErrorMessage} setThinking={setThinking} thinking={thinking} />

            </View>

            <View />

        </SafeAreaView>
    )
}

export default LoginScreen;