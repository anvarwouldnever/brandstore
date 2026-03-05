import { View, Text, TextInput } from 'react-native'
import React from 'react'
import { useScale } from '../../hooks/useScale'

const Inputs = ({ setCardInput, setCashInput, payment }: any) => {

    const { s, vs } = useScale()

    if (payment?.code !== 'combined') return null

    return (
        <View style={{ width: '100%', rowGap: vs(16) }}>
            
            <TextInput 
                style={{ backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: 'grey', borderRadius: 12, width: '70%', height: vs(36), paddingHorizontal: vs(8), fontSize: vs(14) }} 
                placeholder='Введите наличные'
                keyboardType='numeric'
                onChangeText={(text) => setCashInput(text)}
            />

            <TextInput 
               style={{ backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: 'grey', borderRadius: 12, width: '70%', height: vs(36), paddingHorizontal: vs(8), fontSize: vs(14) }} 
               placeholder='Введите сумму карточки'
               keyboardType='numeric'
               onChangeText={(text) => setCardInput(text)}
            />
        </View>
    )
}

export default Inputs