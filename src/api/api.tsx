import axios from "axios";
import * as SecureStore from 'expo-secure-store';

const BASE_URL = 'https://api.brandstore.uz/';

const api = axios.create({
    baseURL: BASE_URL,
});

api.interceptors.request.use(
    async (config: any) => {

        const token = await SecureStore.getItemAsync('token');

        config.headers['X-Requested-With'] = 'XMLHttpRequest';
        config.headers['Content-Type'] = 'application/json';
        
        if (!config.skipAuth && token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;