import axios from './axiosHelper';

export const postApi = {
    getGamesList: (pageData) => {
        return axios.get('/posts/games', {
            params: { page: pageData.page, pageSize: pageData.pageSize }
        });
    },

    getGameById: (gameId) => {
        return axios.get('/posts/game', { params: { id: gameId } });
    },

    getReplies: (pageData) => {
        return axios.get('/posts/replies', {
            params: { page: pageData.page, pageSize: pageData.pageSize, id: pageData.id }
        });
    },

    sendComment: (commentData) => {
        return axios.post('/posts/sent', commentData);
    },

    changeLikeStatus: (params) => {
        return axios.post('/posts/replielikes/statuschange', params);
    },

    upload: (params, token) => {
        return axios.post('/posts/uploadPost', params, {
            headers: { 'Content-Type': 'multipart/form-data', token }
        });
    },

    search: (params) => {
        return axios.post('/posts/search', params);
    },
};
