import { View, Text, ActivityIndicator, TouchableOpacity } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons';
import { useScale } from '../../hooks/useScale';
import { ChangeOrderStatus } from '../../api/methods/payment/payment';

const Buttons = ({ status, paymentLoading, deliveryLoading, confirmAction, setStatus, refresh, setDeliveryLoading, setPaymentLoading, order }: any) => {

    const { s, vs } = useScale()

    const pay = async() => {      
        try {
            setPaymentLoading(true)
            const res = await ChangeOrderStatus(order?.item?.id, "paid")
            if (res.data) {
                setStatus(2)
                refresh()
            }
        } catch (e) {
            alert(e?.response?.data?.message || "Ошибка сервера")
            console.log(e?.response.data)
        } finally {
            setPaymentLoading(false)
        }
    };
    
    const deliver = async() => {
        try {
            setDeliveryLoading(true)
            const res = await ChangeOrderStatus(order?.item?.id, "delivered")
            if (res.data) {
                setStatus(3)
                refresh()
            }
        } catch (e) {
            alert(e?.response?.data?.message || "Ошибка сервера")
            console.log(e?.response.data)
        } finally {
            setDeliveryLoading(false)
        }
    };

    const disabled = status === -1 || status === 2 || status === 3

    return (
        <View style={{ width: '100%', height: 'auto', rowGap: vs(4), alignItems: 'center', marginBottom: vs(35), marginTop: vs(5) }}>
            
            <TouchableOpacity disabled={disabled} onPress={() => confirmAction(pay, "Оплатить заказ?")} style={{ opacity: disabled ? 0.5 : 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'green', flexDirection: 'row', columnGap: vs(5), height: vs(52), width: '100%', shadowColor: "#000", shadowOffset: { width: 2, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5  }}>

                { paymentLoading ? 
                    <ActivityIndicator color={'white'} size={'small'} /> 
                : 
                    <>
                        <Text style={{ fontSize: vs(16), fontWeight: '500', color: 'white' }}>{status === 0 ?  "Оплатить заказ" : status === -1 ? "Оплата заказа отменена" : status === 2 || status === 3 ? "Заказ оплачен" : ""}</Text>

                        <Ionicons name="wallet-outline" size={vs(22)} color="white" />
                    </>
                } 

            </TouchableOpacity>

            {(status == 2 || status == 3) && <TouchableOpacity disabled={status === 3} onPress={() => confirmAction(deliver, "Подтвердить доставку?")} style={{ opacity: status === 3 ? 0.5 : 1, justifyContent: 'center', alignItems: 'center', flexDirection: 'row', columnGap: vs(5), backgroundColor: '#007AFF', height: vs(52), width: '100%', shadowColor: "#000", shadowOffset: { width: 2, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5 }}>

                { deliveryLoading ? 
                    <ActivityIndicator color={'white'} size={'small'} /> 
                : 
                    <>
                        <Text style={{ fontSize: vs(16), fontWeight: '500', color: 'white' }}>{status === 3 ? "Заказ доставлен" : "Подтвердить доставку"}</Text>

                        <Ionicons name="car-outline" size={vs(22)} color="white" />
                    </>
                }

            </TouchableOpacity> }

        </View>
    )
};

export default Buttons