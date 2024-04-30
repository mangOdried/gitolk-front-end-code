import axios from 'axios';

axios.defaults.timeout = 10000; //超时终止请求
axios.defaults.baseURL = 'http://127.0.0.1:8080'; //配置请求地址
axios.defaults.withCredentials = true;

// 请求拦截器
axios.interceptors.request.use(config => {
    //Ajax请求执行该方法，请求带上token
    const token = localStorage.getItem('userToken');
    // const refreshToken = localStorage.getItem('freshToken');
    if (token !== null && token !== undefined && token !== '') {
        config.headers.Authorization = token;
        var host = window.location.host;
        config.headers['appHost'] = host;
    }
    // if (refreshToken !== null && refreshToken !== undefined && refreshToken !== '') {
    //     config.headers.freshToken = refreshToken;
    // }
    //全局配置，get请求加时间戳
    if (config.method.toLowerCase() === "get") {
        config.url += config.url.match(/\?/) ? "&" : "?";
        config.url += "_dc=" + new Date().getTime();
    }
    return config;
}, error => {
    //请求错误处理
    Message.error({
        message: '加载超时'
    });
    return Promise.reject(error);
});

//响应拦截器

axios.interceptors.response.use(response => {

    if (response.headers.hasOwnProperty('authorization') && response.headers.hasOwnProperty('freshtoken')) {
        localStorage.setItem("userToken", response.headers.authorization);
        // localStorage.setItem("freshToken", response.headers.freshtoken);
    }

    return response;
},
    error => {
        ElMessage({
            message: error.response.data.msg,
            type: "error",
            duration: 2000,
        });
        // return Promise.reject(error);
    }
);
export default axios; //暴露axios实例