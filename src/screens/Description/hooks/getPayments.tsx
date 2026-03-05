import { useEffect, useState } from 'react'
import { GetPayments } from '../../../api/methods/payment/payment';
import { alertHandler } from '../../../network/alertHandler';
import { checkNetwork } from '../../../network/checkNetwork';

export const getPayments = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [payments, setPayments] = useState<Array<object>>([])

    useEffect(() => {
        const fetchPayments = async () => {
            try {

                const network = await checkNetwork()
                if (!network) { alertHandler(); return; }

                const response = await GetPayments();
                setPayments(response?.data?.data);
                
            } catch (e) {
                console.log(e?.response?.data)
                setError(e?.response?.data || 'Ошибка загрузки методов оплаты');
            } finally {
                setLoading(false);
            }
        };

        fetchPayments();
    }, []);

    return { payments, loading, error };
};