import axios from './axiosHelper';

export const tokenApi = {
    get: () => {
        return axios.get('/token');
    },
};
