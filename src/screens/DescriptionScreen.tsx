import { View, Text, ScrollView, TouchableOpacity, FlatList, Alert } from 'react-native'
import React, { useState } from 'react'
import { useScale } from '../hooks/useScale'
import { Ionicons } from '@expo/vector-icons'
import Modal from 'react-native-modal';
import Product from './Main/Order/Product';
import { getPayments } from './Description/hooks/getPayments';
import Inputs from './Description/Inputs';
import Buttons from './Description/Buttons';
import Delivery from './Description/Delivery';
import OrderInfo from './Description/OrderInfo';
import SavePaymentMethod from './Description/SavePaymentMethod';

const DescriptionScreen = ({ route }: any) => {

    const order = route?.params?.order;
    const refresh = route?.params?.refresh;

    const { vs } = useScale();

    const { payments } = getPayments();

    const [modal, setModal] = useState<boolean>(false);
    const [payment, setPayment] = useState<any>(order?.item?.payment);
    const [initialPayment, setInitialPayment] = useState<any>(order?.item?.payment?.name);
    const [status, setStatus] = useState<number>(order?.item?.status);

    const [newPaymentMethodLoading, setNewPaymentMethodLoading] = useState<boolean>(false);
    const [paymentLoading, setPaymentLoading] = useState<boolean>(false);
    const [deliveryLoading, setDeliveryLoading] = useState<boolean>(false);

    const [cashInput, setCashInput] = useState<string>('0');
    const [cardInput, setCardInput] = useState<string>('0');

    const price = order?.item?.delivery_price;
    const period = order?.item?.delivery?.description;
    const name = order?.item?.delivery?.name;
    const address = order?.item?.address?.address;
    const region = order?.item?.address?.region;
    const date = order?.item?.created_at;
    const total = order?.item?.total;
    const phone = order?.item?.user?.phone;
    const products = order?.item?.cart?.items;

    const confirmAction = (action: () => void, text: string) => {
        Alert.alert(
            "Подтверждение",
            text,
            [
                { text: "Нет", style: "cancel" },
                { text: "Да", onPress: action }
            ]
        );
    };

    const onPaymentChange = (method: any) => {
        if (method === payment) {
            setModal(false)
            return
        }

        setPayment(method)
        setModal(false)
    };

    return (
        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>

            <Text style={{ fontSize: vs(14), color: 'grey', fontWeight: '600', padding: vs(15)}}>Доставка</Text>

            <Delivery price={price} name={name} period={period} region={region} address={address} />

            <Text style={{ fontSize: vs(14), color: 'grey', fontWeight: '600', padding: vs(15)}}>Информация о заказе</Text>

            <OrderInfo phone={phone} date={date} initialPayment={initialPayment} total={total} />

            <Text style={{ fontSize: vs(14), color: 'grey', fontWeight: '600', padding: vs(15)}}>Изменить способ оплаты</Text>

            <View style={{ width: '100%', height: 'auto', backgroundColor: 'white', padding: vs(15), rowGap: vs(22), alignItems: 'center' }}>

                <View style={{ width: '100%', height: 'auto', flexDirection: 'row', columnGap: vs(5), alignItems: 'center' }}>

                    <Text style={{ fontSize: vs(14), fontWeight: '600', lineHeight: vs(16) }}>Оплата:</Text>

                    <TouchableOpacity disabled={status === 2 || status === 3 || status === -1} onPress={() => setModal(true)} style={{ alignSelf: 'flex-end', flexDirection: 'row', width: '80%', alignItems: 'center', justifyContent: 'space-between' }}>

                        <Text style={{ fontSize: vs(14), fontWeight: '400', maxWidth: '100%', lineHeight: vs(16) }}>{payment?.name}</Text>

                        <Ionicons name='chevron-down' size={vs(18)} />

                    </TouchableOpacity>

                </View>

                {(payment?.code === 'combined' && status != -1) && <Inputs cashInput={cashInput} cardInput={cardInput} setCardInput={setCardInput} setCashInput={setCashInput} payment={payment} />}

                {initialPayment != payment?.name && <SavePaymentMethod payment={payment} cardInput={cardInput} cashInput={cashInput} total={total} newPaymentMethodLoading={newPaymentMethodLoading} setInitialPayment={setInitialPayment} setNewPaymentMethodLoading={setNewPaymentMethodLoading} order={order} />}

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

            <Buttons status={status} paymentLoading={paymentLoading} deliveryLoading={deliveryLoading} confirmAction={confirmAction} setStatus={setStatus} refresh={refresh} setDeliveryLoading={setDeliveryLoading} setPaymentLoading={setPaymentLoading} order={order} />

        </ScrollView>
    );
};

export default DescriptionScreen;











// const handlePrint = async () => {
//     try {
//         const html = `
//             <html>
//                 <body style="font-family: sans-serif;">
//                     <h2>Чек</h2>
//                     <p>Заказ № ${order?.item?.id}</p>
//                     <p>Сумма: ${total} сум</p>
//                     <p>Клиент: ${order?.item?.user?.first_name}</p>
//                 </body>
//             </html>
//         `;

//         await Print.printAsync({
//             html
//         });

//     } catch (error) {
//         console.log("Ошибка печати:", error);
//     }
// };