import axios from './axiosHelper';

export const personalLogApi = {
    upload: (params, token) => {
        return axios.post('/personal/uploadLog', params, {
            headers: { token }
        });
    },

    getList: (params) => {
        return axios.get('/personal/getLogs', { params });
    },

    getById: (id) => {
        return axios.get(`/personal/getLogById/${id}`);
    },

    update: (params) => {
        return axios.post('/personal/updatePersonalLog', params);
    },

    delete: (params) => {
        return axios.post('/personal/deletePersonalLog', params);
    },

    uploadImage: (params) => {
        return axios.post('/personal/sentLogImg', params, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
    },
};
