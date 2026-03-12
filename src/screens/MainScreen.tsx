import { View, FlatList, ActivityIndicator, Text } from 'react-native'
import React, { useEffect } from 'react'
import { useScale } from '../hooks/useScale'
import { getOrders } from './Main/hooks/getOrders'
import Order from './Main/Order'
import { store } from './store/store'
import { observer } from 'mobx-react-lite'
import * as SplashScreen from 'expo-splash-screen';
import { useFocusEffect } from '@react-navigation/native'

const MainScreen = () => {

    const { vs } = useScale()

    const { orders, loadMore, loadingMore, refreshing, refresh } = getOrders("on_the_way");

    useEffect(() => {
        if (!loadingMore) {
            SplashScreen.hideAsync();
        }
    }, [loadingMore])

    const filteredOrders = store.selectedRegions.length > 0 ? orders.filter(order => order?.address?.region?.name && store.selectedRegions.includes(order?.address?.region?.name)): orders;

    return (
        <View style={{ flex: 1 }}>

            <FlatList 
                data={filteredOrders}
                renderItem={(order) => <Order order={order} refresh={refresh} />}
                keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                style={{ flex: 1 }}
                contentContainerStyle={{ padding: vs(16), rowGap: vs(16), paddingBottom: vs(50) }}
                showsVerticalScrollIndicator={false}
                onEndReached={loadMore}
                onEndReachedThreshold={0.8}
                refreshing={refreshing}
                onRefresh={refresh}
                ListFooterComponent={ loadingMore ? <ActivityIndicator style={{ marginVertical: vs(22) }} /> : null }
                ListEmptyComponent={ store.selectedRegions.length > 0 ?
                        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: vs(50), alignSelf: 'center' }}>
                            <Text style={{ fontSize: vs(16), fontWeight: '500', color: 'black', textAlign: 'center' }}>Нет заказов по выбранным районам</Text>
                        </View>
                    :
                        null
                }
            />

        </View>
    )
}

export default observer(MainScreen)