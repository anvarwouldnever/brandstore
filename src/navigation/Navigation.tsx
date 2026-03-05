import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import { TouchableOpacity, View, Text, Platform } from 'react-native';
import { useScale } from '../hooks/useScale'
import { observer } from 'mobx-react-lite';
import LoginScreen from '../screens/LoginScreen';
import { NavigationContainer } from '@react-navigation/native';
import { navigationRef, navigationReset } from './utils/navigate';
import MainScreen from '../screens/MainScreen';
import { Ionicons } from '@expo/vector-icons';
import DescriptionScreen from '../screens/DescriptionScreen';
import FilterScreen from '../screens/FilterScreen';
import * as SecureStore from 'expo-secure-store';
import { store } from '../screens/store/store';

const Stack = createStackNavigator();

const Navigation = () => {

    const { s, vs } = useScale();

    const token = SecureStore.getItem('token');

    const logout = () => {
        SecureStore.deleteItemAsync('token')
        navigationReset("Login")
    }

    const MainHeaderRight = () => {
        return (
            <TouchableOpacity onPressIn={() => logout()} style={{ justifyContent: 'center', alignItems: 'center' }} onPress={() => navigationReset("Login")}>
                
                <Ionicons name='exit-outline' size={vs(24)} />

                <Text style={{ fontWeight: '500' }}>Выйти</Text>

            </TouchableOpacity>
        )
    }

    const MainHeaderLeft = () => {
        return (
            <TouchableOpacity onPress={() => navigationRef.navigate("Filter")} style={{ justifyContent: 'center', alignItems: 'center' }}>
                
                <Ionicons name='filter' size={vs(24)} />

                <Text style={{ fontWeight: '500' }}>Фильтр</Text>

            </TouchableOpacity>
        )
    }

    const DescriptionHeaderLeft = () => {
        return (
            <TouchableOpacity onPress={() => navigationRef.goBack()}>
                
                <Ionicons name='chevron-back' size={vs(24)} color={"#007AFF"} />

            </TouchableOpacity>
        )
    }

    const resetFilter = () => {
        store.setRegions([])
        navigationRef.goBack()
    }

    const FilterHeaderRight = () => {
        return (
            <TouchableOpacity onPress={() => resetFilter()}>

                <Text style={{ fontSize: vs(14), color: '#007AFF' }}>Сбросить</Text>

            </TouchableOpacity>
        )
    }

    return (
        <View style={{ flex: 1 }}>

            <NavigationContainer ref={navigationRef}>

                <Stack.Navigator initialRouteName={token? "Main" : "Login"} id={undefined}>

                    <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
                    <Stack.Screen name="Main" component={MainScreen} options={{ headerTitle: 'Заказы', headerTitleAlign: 'center', headerTitleStyle: { fontWeight: '600', fontSize: vs(16) }, headerStyle: { height: Platform.OS === 'android' ? vs(95) : vs(110) }, headerRight: () => <MainHeaderRight />, headerLeft: () => <MainHeaderLeft />, headerLeftContainerStyle: { paddingLeft: vs(10) }, headerRightContainerStyle: { paddingRight: vs(10) } }} />
                    <Stack.Screen name="Description" component={DescriptionScreen} options={{ headerTitle: 'Заказ N26580', headerTitleAlign: 'center', headerTitleStyle: { fontWeight: '600', fontSize: vs(16) }, headerStyle: { height: Platform.OS === 'android' ? vs(95) : vs(110) }, headerLeft: () => <DescriptionHeaderLeft />, headerLeftContainerStyle: { paddingLeft: vs(10)} }} />
                    <Stack.Screen name="Filter" component={FilterScreen} options={{ headerTitle: "Фильтр", headerTitleStyle: { fontWeight: '600', fontSize: vs(16) }, headerTitleAlign: 'center', headerStyle: { height: Platform.OS === 'android' ? vs(95) : vs(110) }, headerRight: () => <FilterHeaderRight />, headerRightContainerStyle: { paddingRight: vs(10) } }} />

                </Stack.Navigator>

            </NavigationContainer>

        </View>
    )
}

export default observer(Navigation);