import { View, Text, Image } from 'react-native'
import React from 'react'
import { useScale } from '../../../hooks/useScale'
import { Ionicons } from '@expo/vector-icons'

const Product = ({ product }: any) => {

    const { s, vs } = useScale()

    const name = product?.item?.product?.name;
    const quantity = product?.item?.quantity;
    const warranty = product?.item?.warranty;
    const provider = product?.item?.shop?.name;
    const shipment = product?.item?.shipment === 0 ? 'Склад поставщика' : 'Склад Brandstore';
    const isScanned = product?.item?.exported === 1;
    const image = product?.item?.product?.images?.[0]?.url

    return (
        <View style={{ width: '100%', height: 'auto', alignItems: 'center', flexDirection: 'row', columnGap: vs(22) }}>

            <Image style={{ width: vs(100), height: vs(100), resizeMode: 'contain' }} source={{ uri: image }} />

            <View style={{ width: '61%', height: 'auto', rowGap: vs(4) }}>

                <Text style={{ fontSize: vs(14), fontWeight: '600' }}>{name}</Text>

                <Text style={{ fontSize: vs(14), fontWeight: '400' }}>Количество: {quantity} шт</Text>

                <Text style={{ fontSize: vs(14), fontWeight: '400' }}>Гарантия: {warranty} месяцев</Text>

                <Text style={{ fontSize: vs(14), fontWeight: '400' }}>Поставщик: {provider}</Text>

                <Text style={{ fontSize: vs(14), fontWeight: '400' }}>Отгрузка: {shipment}</Text>

                <Text style={{ fontSize: vs(14), fontWeight: '400' }}>Отсканирован: {isScanned ? 'Да' : 'Нет'}{" "} <Ionicons name="qr-code-outline" size={vs(18)} color={isScanned ? 'green' : 'red'}/></Text>

            </View>

        </View>
    )
}

export default Product