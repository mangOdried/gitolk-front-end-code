import axios from './axiosHelper';

export const followApi = {
    followUser: (entityType, entityId) => {
        return axios.get('/follow', { params: { entityType, entityId } });
    },

    getStatus: (params) => {
        return axios.post('/follow/status', params);
    },

    getFollowees: (userId, offset, limit) => {
        return axios.get('/follow/followees', { params: { userId, offset, limit } });
    },

    getFollowers: (userId, offset, limit) => {
        return axios.get('/follow/followers', { params: { userId, offset, limit } });
    },
};
