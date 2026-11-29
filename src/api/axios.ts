import axios from 'axios'
import { getAccessToken } from "./auth.storage";

const api=axios.create({
    baseURL:'/api/accounts/',
    headers:{
        'Content-Type':'application/json'
    }
})

api.interceptors.request.use((config) => {
    const accessToken = getAccessToken();
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
});

export default api;