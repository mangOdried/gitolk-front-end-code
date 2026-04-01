import axios from './axiosHelper';

export const userApi = {
    login: (params) => {
        return axios.post('/users/login', params);
    },

    register: (params) => {
        return axios.post('/users/sign', params);
    },

    logout: () => {
        return axios.post('/users/logout');
    },

    getAvatar: () => {
        return axios.post('/users/getAvatar');
    },

    getOtherAvatar: (params) => {
        return axios.post('/users/getOtherAvatar', params);
    },

    updateSignature: (params) => {
        return axios.post('/users/updateSignNature', params);
    },

    search: (params) => {
        return axios.post('/users/search', params);
    },

    uploadAvatar: (params, headers) => {
        return axios.post('/users/upload/avatar', params, { headers });
    },
};
