import { View, Text, ActivityIndicator, TouchableOpacity } from 'react-native'
import React from 'react'
import { useScale } from '../../hooks/useScale';
import { UpdatePayment } from '../../api/methods/payment/payment';

const SavePaymentMethod = ({ payment, cardInput, cashInput, total, newPaymentMethodLoading, setInitialPayment, setNewPaymentMethodLoading, order }: any) => {

    const { s, vs } = useScale()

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
};

export default SavePaymentMethod