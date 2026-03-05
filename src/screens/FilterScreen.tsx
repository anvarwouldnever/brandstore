import { View, Text, TouchableOpacity, ActivityIndicator, FlatList } from 'react-native'
import React from 'react'
import { useScale } from '../hooks/useScale'
import { getRegions } from './Main/hooks/getRegions'
import { getOrders } from './Main/hooks/getOrders'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import CheckboxRegion from './Filter/CheckboxRegion'

const FilterScreen = () => {
    
    const { vs } = useScale()
    const navigation = useNavigation<any>()

    const { regions, loading } = getRegions()
    const { regionCounts } = getOrders()

    const sortedRegionsByGroup = React.useMemo(() => {
        return regions.map((group: any) => {
            const sorted = [...group.regions].sort((a: any, b: any) => {
                const countA = regionCounts[a.name] || 0
                const countB = regionCounts[b.name] || 0
                return countB - countA
            })
            return { ...group, regions: sorted }
        })
    }, [regions, regionCounts])

    return (
        <View style={{ flex: 1, padding: vs(16), justifyContent: 'center' }}>
            
            <Text style={{ fontSize: vs(16), fontWeight: '500', marginBottom: vs(16) }}>По районам</Text>

            <FlatList
                data={sortedRegionsByGroup}
                keyExtractor={(group, i) => i.toString()}
                renderItem={({ item: group }) => (
                    
                    <View style={{ rowGap: vs(14), marginBottom: vs(16) }}>
                        
                        {group.regions.map((region: any) => (
                            
                            <CheckboxRegion key={region?.name} name={region?.name} orders={regionCounts[region?.name] || 0} />
                        
                        ))}

                    </View>
                    
                )}
            />

            <TouchableOpacity style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: '#007AFF', marginVertical: vs(16), paddingVertical: vs(16), borderRadius: vs(16) }} onPress={() => navigation.goBack()}>
                
                <Text style={{ color: 'white', fontWeight: '500', fontSize: vs(14) }}>Отфильтровать</Text>
            
            </TouchableOpacity>

            {loading && <ActivityIndicator size={'large'} style={{ position: 'absolute', alignSelf: 'center' }} color={'black'} />}
        
        </View>
    )
}

export default observer(FilterScreen);