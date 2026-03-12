import { View, Text } from 'react-native'
import React from 'react'
import { useScale } from '../../hooks/useScale';

const Delivery = ({ price, name, period, region, address }: any) => {

    const { s, vs } = useScale()

    return (
        <View style={{ width: '100%', height: 'auto', backgroundColor: 'white', padding: vs(15), rowGap: vs(10)  }}>
            
            <View style={{ width: '100%', height: 'auto', flexDirection: 'row', columnGap: vs(5) }}>
                
                <Text style={{ fontSize: vs(14), fontWeight: '600', lineHeight: vs(16) }}>Название:</Text>

                <Text style={{ fontSize: vs(14), fontWeight: '400', maxWidth: '61%', lineHeight: vs(16) }}>{name}</Text>

            </View>

            <View style={{ width: '100%', height: 'auto', flexDirection: 'row', columnGap: vs(5) }}>

                <Text style={{ fontSize: vs(14), fontWeight: '600', lineHeight: vs(16) }}>Цена доставки:</Text>

                <Text style={{ fontSize: vs(14), fontWeight: '400', maxWidth: '61%', lineHeight: vs(16) }}>{price} сум</Text>

            </View>

            <View style={{ width: '100%', height: 'auto', flexDirection: 'row', columnGap: vs(5) }}>

                <Text style={{ fontSize: vs(14), fontWeight: '600', lineHeight: vs(16) }}>Период доставки:</Text>

                <Text style={{ fontSize: vs(14), fontWeight: '400', maxWidth: '61%', lineHeight: vs(16) }}>{period}</Text>

            </View>

            <View style={{ width: '100%', height: 'auto', flexDirection: 'row', columnGap: vs(5) }}>

                <Text style={{ fontSize: vs(14), fontWeight: '600', lineHeight: vs(16) }}>Город/Регион:</Text>

                <Text style={{ fontSize: vs(14), fontWeight: '400', maxWidth: '61%', lineHeight: vs(16) }}>{region?.city?.name}, {region?.name}</Text>

            </View>

            <View style={{ width: '100%', height: 'auto', flexDirection: 'row', columnGap: vs(5) }}>

                <Text style={{ fontSize: vs(14), fontWeight: '600', lineHeight: vs(16) }}>Адрес доставки:</Text>

                <Text style={{ fontSize: vs(14), fontWeight: '400', maxWidth: '61%', lineHeight: vs(16) }}>{address}</Text>

            </View>

        </View>
    )
};

export default Delivery