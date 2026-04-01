import axios from 'axios';
import { API_BASE_URL, REQUEST_TIMEOUT } from '../config';

axios.defaults.timeout = REQUEST_TIMEOUT;
axios.defaults.baseURL = API_BASE_URL;
axios.defaults.withCredentials = true;

axios.interceptors.request.use(config => {
    const token = localStorage.getItem('userToken');
    if (token) {
        config.headers.Authorization = token;
        config.headers['appHost'] = window.location.host;
    }
    if (config.method.toLowerCase() === 'get') {
        config.params = { ...config.params, _dc: Date.now() };
    }
    return config;
}, error => {
    ElMessage({ message: '加载超时', type: 'error', duration: 2000 });
    return Promise.reject(error);
});

axios.interceptors.response.use(response => {
    if (response.headers.authorization) {
        localStorage.setItem('userToken', response.headers.authorization);
    }
    return response;
}, error => {
    const msg = error?.response?.data?.msg || '请求失败';
    ElMessage({ message: msg, type: 'error', duration: 2000 });
    return Promise.reject(error);
});

export default axios;
