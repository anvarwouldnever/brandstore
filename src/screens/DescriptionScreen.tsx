import { View, Text, ScrollView, Linking, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import { useScale } from '../hooks/useScale'
import { Ionicons } from '@expo/vector-icons'
import Modal from 'react-native-modal';
import Product from './Main/Order/Product';
import { getPayments } from './Description/hooks/getPayments';
import { ChangeOrderStatus, UpdatePayment } from '../api/methods/payment/payment';
import Inputs from './Description/Inputs';
import * as Print from 'expo-print';

const DescriptionScreen = ({ route }: any) => {

    const order = route?.params?.order

    const { s, vs } = useScale()

    const { payments } = getPayments()

    const [modal, setModal] = useState<boolean>(false)
    const [payment, setPayment] = useState<any>(order?.item?.payment)
    const [initialPayment, setInitialPayment] = useState<any>(order?.item?.payment?.name)

    const [newPaymentMethodLoading, setNewPaymentMethodLoading] = useState<boolean>(false)

    const [cashInput, setCashInput] = useState<string>('0')
    const [cardInput, setCardInput] = useState<string>('0')

    const price = order?.item?.delivery_price;
    const period = order?.item?.delivery?.description;
    const name = order?.item?.delivery?.name;
    const address = order?.item?.address?.address;
    const region = order?.item?.address?.region;
    const date = order?.item?.created_at;
    const total = order?.item?.total;
    const phone = order?.item?.user?.phone;
    const products = order?.item?.cart?.items;

    const Delivery = () => {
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
    }

    const OrderInfo = () => {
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
    }

    const handlePrint = async () => {
        try {
            const html = `
                <html>
                    <body style="font-family: sans-serif;">
                        <h2>Чек</h2>
                        <p>Заказ № ${order?.item?.id}</p>
                        <p>Сумма: ${total} сум</p>
                        <p>Клиент: ${order?.item?.user?.first_name}</p>
                    </body>
                </html>
            `;
    
            await Print.printAsync({
                html
            });
    
        } catch (error) {
            console.log("Ошибка печати:", error);
        }
    };

    const pay = async() => {
        try {
            await ChangeOrderStatus(order?.item?.id, "paid")
        } catch (e) {
            alert(e?.response?.data?.message)
            console.log(e?.response.data)
        }
    }

    const Buttons = () => {
        return (
            <View style={{ width: '100%', height: 'auto', rowGap: vs(4), alignItems: 'center', marginBottom: vs(35), marginTop: vs(5) }}>
                
                <TouchableOpacity onPress={() => pay()} style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: 'green', paddingVertical: vs(16), width: '100%', shadowColor: "#000", shadowOffset: { width: 2, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5  }}>

                    <Text style={{ fontSize: vs(16), fontWeight: '500', color: 'white' }}>Оплатить заказ</Text>

                </TouchableOpacity>

                <TouchableOpacity onPress={() => handlePrint()} style={{ justifyContent: 'center', alignItems: 'center', flexDirection: 'row', columnGap: vs(5), backgroundColor: '#007AFF', paddingVertical: vs(16), width: '100%', shadowColor: "#000", shadowOffset: { width: 2, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5 }}>

                    <Text style={{ fontSize: vs(16), fontWeight: '500', color: 'white' }}>Распечатать чек</Text>

                    <Ionicons name='print-outline' size={vs(22)} color={'white'} />

                </TouchableOpacity>

            </View>
        )
    }

    const onPaymentChange = (method: any) => {
        if (method === payment) {
            setModal(false)
            return
        }

        setPayment(method)
        setModal(false)
    }

    const savePayment = async () => {
        try {
            setNewPaymentMethodLoading(true)
            const cash = +cashInput.replace(/\s/g, '') || 0;
            const card = +cardInput.replace(/\s/g, '') || 0;
            const totalNumber = +total || 0;
        
            if (payment?.code === 'combined' && cash + card !== totalNumber) return alert(`Сумма должна быть ${totalNumber}`);
        
            await UpdatePayment(order?.item?.id, payment?.id, cash, card);

            setInitialPayment(payment?.name)
        
            console.log("Оплата обновлена");
        } catch (e: any) {
            console.log("Ошибка обновления оплаты", e.response?.data || e.message);
        } finally {
            setNewPaymentMethodLoading(false)
        }
    };

    const SavePaymentMethod = () => {
        
        const cash = parseFloat(cashInput)
        const card = parseFloat(cardInput)
        const disabled = payment?.code === 'combined' && (cash + card !== total)
        
        return (
            <TouchableOpacity onPress={() => savePayment()} disabled={disabled} style={{ backgroundColor: disabled ? 'grey' : 'green', borderRadius: vs(12), justifyContent: 'center', alignItems: 'center', width: '45%', paddingVertical: vs(12) }}>
                
                {newPaymentMethodLoading ?
                    <ActivityIndicator color={'white'} size={'small'} />
                :
                    <Text style={{ color: 'white', fontSize: vs(14), fontWeight: '500' }}>Сохранить</Text>
                }
            
            </TouchableOpacity>
        )
    }

    return (
        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>

            <Text style={{ fontSize: vs(14), color: 'grey', fontWeight: '600', padding: vs(15)}}>Доставка</Text>

            <Delivery />

            <Text style={{ fontSize: vs(14), color: 'grey', fontWeight: '600', padding: vs(15)}}>Информация о заказе</Text>

            <OrderInfo />

            <Text style={{ fontSize: vs(14), color: 'grey', fontWeight: '600', padding: vs(15)}}>Изменить способ оплаты</Text>

            <View style={{ width: '100%', height: 'auto', backgroundColor: 'white', padding: vs(15), rowGap: vs(22), alignItems: 'center' }}>
                
                <View style={{ width: '100%', height: 'auto', flexDirection: 'row', columnGap: vs(5), alignItems: 'center' }}>
                    
                    <Text style={{ fontSize: vs(14), fontWeight: '600', lineHeight: vs(16) }}>Оплата:</Text>

                    <TouchableOpacity onPress={() => setModal(true)} style={{ alignSelf: 'flex-end', flexDirection: 'row', width: '80%', alignItems: 'center', justifyContent: 'space-between' }}>
                        
                        <Text style={{ fontSize: vs(14), fontWeight: '400', maxWidth: '100%', lineHeight: vs(16) }}>{payment?.name}</Text>
                        
                        <Ionicons name='chevron-down' size={vs(18)} />

                    </TouchableOpacity>

                </View>

                {payment?.code === 'combined' && <Inputs cashInput={cashInput} cardInput={cardInput} setCardInput={setCardInput} setCashInput={setCashInput} payment={payment} />}

                {initialPayment != payment?.name && <SavePaymentMethod />}

            </View>

            <Modal backdropTransitionInTiming={300} backdropTransitionOutTiming={1} animationIn={'fadeIn'} animationInTiming={300} animationOut={'fadeOut'} animationOutTiming={150} isVisible={modal} onBackdropPress={() => setModal(false)} backdropOpacity={0.3}>
                
                <View style={{ width: '100%', height: 'auto', backgroundColor: 'white', borderRadius: 16, alignItems: 'center', padding: vs(12), rowGap: vs(26) }}>

                    {payments?.map((payment: any, index: number) => {
                        return (
                            <TouchableOpacity onPress={() => onPaymentChange(payment)} key={index}>
                        
                                <Text style={{ fontSize: vs(16), fontWeight: '500' }}>{payment?.name}</Text>

                            </TouchableOpacity>
                        )
                    })}

                    <TouchableOpacity onPress={() => setModal(false)} style={{ paddingHorizontal: vs(28), paddingVertical: vs(10), backgroundColor: '#007AFF', borderRadius: vs(15) }}>

                        <Text style={{ fontSize: vs(16), fontWeight: '500', color: 'white' }}>Отмена</Text>
                    
                    </TouchableOpacity>

                </View>

            </Modal>

            <Text style={{ fontSize: vs(14), color: 'grey', fontWeight: '600', padding: vs(15)}}>Товары</Text>

            <View style={{ width: '100%', height: 'auto', alignItems: 'center', flexDirection: 'row', columnGap: vs(22), backgroundColor: 'white', padding: vs(15), justifyContent: 'center' }}>

                <FlatList 
                    data={products}
                    renderItem={(product) => <Product product={product} />}
                    contentContainerStyle={{ rowGap: vs(18) }}
                    showsVerticalScrollIndicator={false}
                    scrollEnabled={false}
                />

            </View>

            <Buttons />

        </ScrollView>
    )
}

export default DescriptionScreen;