import { View, Text, Linking, TouchableOpacity } from 'react-native'
import React from 'react'
import { useScale } from '../../hooks/useScale';

const OrderInfo = ({ phone, date, initialPayment, total }: any) => {

    const { s, vs } = useScale()

    return (
        <View style={{ width: '100%', height: 'auto', backgroundColor: 'white', padding: vs(15), rowGap: vs(10)  }}>
            
            <View style={{ width: '100%', height: 'auto', flexDirection: 'row', columnGap: vs(5) }}>
                
                <Text style={{ fontSize: vs(14), fontWeight: '600', lineHeight: vs(16) }}>Дата оформления:</Text>

                <Text style={{ fontSize: vs(14), fontWeight: '400', maxWidth: '100%', lineHeight: vs(16) }}>{date}</Text>

            </View>

            <View style={{ width: '100%', height: 'auto', flexDirection: 'row', columnGap: vs(5) }}>

                <Text style={{ fontSize: vs(14), fontWeight: '600', lineHeight: vs(16) }}>Общая сумма:</Text>

                <Text style={{ fontSize: vs(14), fontWeight: '400', maxWidth: '100%', lineHeight: vs(16) }}>{total}</Text>

            </View>

            <View style={{ width: '100%', height: 'auto', flexDirection: 'row', columnGap: vs(5) }}>

                <Text style={{ fontSize: vs(14), fontWeight: '600', lineHeight: vs(16) }}>Метод оплаты:</Text>

                <Text style={{ fontSize: vs(14), fontWeight: '400', maxWidth: '100%', lineHeight: vs(16) }}>{initialPayment}</Text>

            </View>

            <View style={{ width: '100%', height: 'auto', flexDirection: 'row', columnGap: vs(5) }}>

                <Text style={{ fontSize: vs(14), fontWeight: '600', lineHeight: vs(16) }}>Номер телефона:</Text>

                <TouchableOpacity onPress={() => Linking.openURL(`tel:+${phone}`)}>
                    <Text style={{ fontSize: vs(14), fontWeight: '600', maxWidth: '100%', lineHeight: vs(16), color: '#007AFF', textDecorationLine: 'underline' }}>
                        +{phone}
                    </Text>
                </TouchableOpacity>

            </View>

        </View>
    )
};

export default OrderInfo