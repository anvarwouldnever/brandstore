import api from "../../api";

export const Login = (phone: string, password: string) => {
    return api.post('/api/auth/carrier/login', null, 
    {
        params: {
            username: phone,
            password: password,
        },
        skipAuth: true,
    });
};