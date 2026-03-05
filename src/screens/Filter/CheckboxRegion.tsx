import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { store } from '../store/store'
import { useScale } from '../../hooks/useScale'
import Checkbox from 'expo-checkbox'
import { observer } from 'mobx-react-lite'

const CheckboxRegion = ({ name, orders }: any) => {

    const { s, vs } = useScale()

    const toggle = () => store.toggleRegion(name)
    const checked = store.selectedRegions.includes(name)

    return (
        <TouchableOpacity onPress={toggle} style={{ padding: vs(5), flexDirection: 'row', columnGap: vs(10), alignItems: 'center' }}>
            
            <Checkbox value={checked} onValueChange={toggle} color={checked ? '#007AFF' : undefined} />
            
            <Text style={{ fontSize: vs(16) }}>{name} - {orders}</Text>

        </TouchableOpacity>
    )
}

export default observer(CheckboxRegion)