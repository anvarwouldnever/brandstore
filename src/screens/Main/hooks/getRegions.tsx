import { useEffect, useState } from 'react'
import { GetRegions } from '../../../api/methods/region/region';
import { alertHandler } from '../../../network/alertHandler';
import { checkNetwork } from '../../../network/checkNetwork';

export const getRegions = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [regions, setRegions] = useState<Array<object>>([])

    useEffect(() => {
        const fetchRegions = async () => {
            try {

                const network = await checkNetwork()
                if (!network) { alertHandler(); return; }
                
                const response = await GetRegions();
                setRegions(response?.data?.data);
            } catch (e) {
                console.log(e?.response?.data)
                setError(e?.response?.data || 'Ошибка загрузки методов оплаты');
            } finally {
                setLoading(false);
            }
        };

        fetchRegions();
    }, []);

    return { regions, loading, error };
};