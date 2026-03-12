import { View, Text, Image, TouchableOpacity, FlatList } from 'react-native'
import React from 'react'
import { useScale } from '../../hooks/useScale'
import { navigationRef } from '../../navigation/utils/navigate'
import { Ionicons } from '@expo/vector-icons'
import Product from './Order/Product'

const Order = ({ order, refresh } : any) => {

    const { s, vs } = useScale()

    const id = order?.item?.address?.id;
    const date = order?.item?.address?.date;
    const total = order?.item?.total;
    const payment = order?.item?.payment?.name;
    const region = order?.item?.address?.region;
    const address = order?.item?.address?.address;
    const state = order?.item?.state?.name;
    const name = order?.item?.address?.full_name
    const products = order?.item?.cart?.items

    const delivery_period = order?.item?.delivery?.description

    return (
        <TouchableOpacity activeOpacity={0.8} onPress={() => navigationRef.navigate("Description", { order: order, refresh: refresh })} style={{ width: '100%', height: 'auto', backgroundColor: 'white', rowGap: vs(16), borderRadius: vs(10), paddingHorizontal: vs(12), paddingVertical: vs(16) }}>

            <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                
                <Text style={{ fontSize: vs(18), fontWeight: '600' }}>Заказ №{id}</Text>

                <Text style={{ fontSize: vs(12), fontWeight: '400' }}>{date}</Text>

            </View>

            <View style={{ width: '100%', height: 'auto', rowGap: vs(10), alignItems: 'center' }}>
                
                <View style={{ width: '100%', height: 'auto', flexDirection: 'row', columnGap: vs(5) }}>

                    <Text style={{ fontSize: vs(14), fontWeight: '600', lineHeight: vs(16) }}>Общая цена:</Text>

                    <Text style={{ fontSize: vs(14), fontWeight: '400', maxWidth: '70%', lineHeight: vs(16) }}>{total} сум</Text>

                </View>

                <View style={{ width: '100%', height: 'auto', flexDirection: 'row', columnGap: vs(5) }}>

                    <Text style={{ fontSize: vs(14), fontWeight: '600', lineHeight: vs(16) }}>Способ оплаты:</Text>

                    <Text style={{ fontSize: vs(14), fontWeight: '400', maxWidth: '70%', lineHeight: vs(16) }}>{payment}</Text>

                </View>

                <View style={{ width: '100%', height: 'auto', flexDirection: 'row', columnGap: vs(5) }}>

                    <Text style={{ fontSize: vs(14), fontWeight: '600', lineHeight: vs(16) }}>Город/Регион:</Text>

                    <Text style={{ fontSize: vs(14), fontWeight: '400', maxWidth: '70%', lineHeight: vs(16) }}>{region?.city?.name}, {region?.name}</Text>

                </View>

                <View style={{ width: '100%', height: 'auto', flexDirection: 'row', columnGap: vs(5) }}>

                    <Text style={{ fontSize: vs(14), fontWeight: '600', lineHeight: vs(16) }}>Адрес доставки:</Text>

                    <Text style={{ fontSize: vs(14), fontWeight: '400', maxWidth: '70%', lineHeight: vs(16) }}>{address}</Text>

                </View>

                <View style={{ width: '100%', height: 'auto', flexDirection: 'row', columnGap: vs(5) }}>

                    <Text style={{ fontSize: vs(14), fontWeight: '600', lineHeight: vs(16) }}>Статус заказа:</Text>

                    <Text style={{ fontSize: vs(14), fontWeight: '400', maxWidth: '70%', lineHeight: vs(16) }}>{state}</Text>

                </View>

            </View>

            <View style={{  width: '100%', height: 'auto', marginTop: vs(10), rowGap: vs(22) }}>
                
                <Text style={{ fontSize: vs(14), color: 'grey', fontWeight: '600' }}>Товары:</Text>

                <FlatList 
                    data={products}
                    renderItem={(product) => <Product product={product} />}
                    style={{ rowGap: vs(18) }}
                    showsVerticalScrollIndicator={false}
                    scrollEnabled={false}
                />

            </View>

            <TouchableOpacity onPress={() => navigationRef.navigate("Description", { order: order, refresh: refresh })} style={{ flexDirection: 'row', columnGap: vs(5), alignItems: 'center', alignSelf: 'flex-end', marginTop: vs(15) }}>

                <Text style={{ fontSize: vs(14) }}>Описание</Text>

                <Ionicons size={vs(16)} name='arrow-forward' />

            </TouchableOpacity>

        </TouchableOpacity>
    )
}

export default Order