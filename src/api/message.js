import axios from './axiosHelper';

export const messageApi = {
    getList: (current, pageSize) => {
        return axios.get('/message/list', { params: { current, pageSize } });
    },

    getSystemMessages: () => {
        return axios.get('/message/system');
    },

    getDetail: (conversationId, current, pageSize) => {
        return axios.get('/message/list/detail', {
            params: { conversationId, current, pageSize }
        });
    },

    send: (params) => {
        return axios.post('/message/send', params);
    },

    markAsRead: (params) => {
        return axios.post('/message/read', params);
    },
};
