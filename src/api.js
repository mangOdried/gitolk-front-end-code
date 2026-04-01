//api接口
import axios from "../src/api/axiosHelper";

//json对象转url参数
//ignreFileds忽略的关键字
function jsonToUrlParam(json, ignoreFields) {
    return Object.keys(json)
        .filter(key => ignoreFields.indexOf(key) === -1)
        .map(key => key + '=' + json[key]).join('&');
}

export const Api = {
    //用户登录接口
    userLogIn: (params) => {
        const url = "/users/login";
        const configs = { "Content-Type": "application/json" };
        return axios.post(url, params, configs);
    },
    //用户注册接口
    userSignIn: (params) => {
        const url = "/users/sign";
        const configs = { "Content-Type": "application/json" };
        return axios.post(url, params, configs);
    },
    //用户退出登录接口
    userLogout: () => {
        const url = "/users/logout";
        const configs = { "Content-Type": "application/json" };
        return axios.post(url, null, configs);
    }
    ,
    //home games分页接口
    getGamesDate: (pageDate) => {
        const pageDateUrl = "posts/games";
        const configs = { "Content-Type": "application/json" };
        return axios.get(
            pageDateUrl,
            { params: { 'page': pageDate.page, 'pageSize': pageDate.pageSize } },
            configs);
    },

    //home 根据id返回game信息
    getGamesDateByid: (gameId) => {
        const pageDateUrl = "posts/game";
        const configs = { "Content-Type": "application/json" };
        return axios.get(
            pageDateUrl,
            { params: { 'id': gameId } },
            configs);
    },
    //galgames 分页获取回复
    getCommentById: (pageDate) => {
        const pageDateUrl = "posts/replies";
        const configs = { "Content-Type": "application/json" };
        return axios.get(
            pageDateUrl,
            { params: { 'page': pageDate.page, 'pageSize': pageDate.pageSize, 'id': pageDate.id } },
            configs);
    },
    //发送评论
    sendComment: (commentData) => {
        const pageDateUrl = "posts/sent";
        const configs = { "Content-Type": "application/json" };
        return axios.post(
            pageDateUrl,
            commentData,
            configs);
    },
    //获取用户自己的信息（头像，用户名等
    getAvatar: () => {
        const url = "/users/getAvatar";
        const configs = { "Content-Type": "application/json" };
        return axios.post(url, null, configs);

    },
    //获取自己或他人的的信息（头像，用户名等
    getOthersAvatar: (params) => {
        const url = "/users/getOtherAvatar";
        const configs = { "Content-Type": "application/json" };
        return axios.post(url, params, configs);

    },
    //改变点赞状态
    likeStatusChange: (params) => {
        const url = "posts/replielikes/statuschange";
        const configs = { "Content-Type": "application/json" };
        return axios.post(url, params, configs);
    },
    //关注用户
    followUser: (entityType, entityId) => {
        const url = `follow?entityType=${entityType}&entityId=${entityId}`;
        const configs = { "Content-Type": "application/json" };
        return axios.get(url, configs);
    },
    //获取关注状态
    getFollowStatus: (params) => {
        const url = `follow/status`;
        const configs = { "Content-Type": "application/json" };
        return axios.post(url, params, configs);
    },
    //上传游戏帖子
    uploadPost: (params, token) => {
        const url = "posts/uploadPost"
        const configs = { "Content-Type": "multipart/form-data", "token": token };
        return axios.post(url, params, { headers: configs })
    },
    //上传个人日志
    uploadPersonalLog: (params, token) => {
        const url = "personal/uploadLog";
        const configs = { "Content-Type": "application/json", "token": token };
        return axios.post(url, params, { headers: configs });
    },
    //获取分页个人日志
    getPersonalLogs: (params) => {
        const url = "personal/getLogs";
        const configs = { "Content-Type": "application/json" };
        return axios.get(url, { params }, configs);
    },
    //通过id获取个人日志
    getPersonalLogById: (id) => {
        const url = `personal/getLogById/${id}`;
        const configs = { "Content-Type": "application/json" };
        return axios.get(url, configs);
    },
    //更新个人日志
    updatePersonLog: (params) => {
        const url = "personal/updatePersonalLog"
        const configs = { "Content-Type": "application/json" };
        return axios.post(url, params, configs)
    },
    //删除个人日志
    deletePersonalLogById: (params) => {
        const url = "personal/deletePersonalLog"
        const configs = { "Content-Type": "application/json" };
        return axios.post(url, params, configs)
    },
    //上传日志图片
    sentPersonalLogImg: (params) => {
        const url = "personal/sentLogImg"
        const configs = { headers: { "Content-Type": "multipart/form-data" } };
        return axios.post(url, params, configs)
    },
    //更新个人签名
    updatePersonalSignNature: (params) => {
        const url = "users/updateSignNature"
        const configs = { headers: { "Content-Type": "application/json" } };
        return axios.post(url, params, configs)
    },
    //查询帖子接口
    indexPost: (params) => {
        const url = "posts/search";
        const configs = { "Content-Type": "application/json" };
        return axios.post(url, params, configs)
    },
    //查询用户接口
    indexUsers: (params) => {
        const url = "users/search";
        const configs = { "Content-Type": "application/json" };
        return axios.post(url, params, configs)
    },
    //获取token接口
    getToken: () => {
        const url = "token"
        const configs = { "Content-Type": "application/json" };
        return axios.get(url, null, configs);
    },
    //获取消息列表接口
    getMessages: (current, pageSize) => {
        const url = `/message/list?current=${current}&pageSize=${pageSize}`
        const configs = { "Content-Type": "application/json" };
        return axios.get(url, configs);
    },
    getSystemMessages: () => {
        const url = `/message/system`
        const configs = { "Content-Type": "application/json" };
        return axios.get(url, configs);
    },
    //获取对话消息详情
    getMessagesDetail: (conversationId, current, pageSize) => {
        const url = `/message/list/detail?conversationId=${conversationId}&current=${current}&pageSize=${pageSize}`
        const configs = { "Content-Type": "application/json" };
        return axios.get(url, configs);
    },
    //发送私信消息
    sendPrivateMessage: (params) => {
        const url = `/message/send`
        const configs = { "Content-Type": "application/json" };
        return axios.post(url, params, configs);
    },
    //私信状态改变
    messageStatusChange: (params) => {
        const url = `/message/read`
        const configs = { "Content-Type": "application/json" };
        return axios.post(url, params, configs);
    },
    //用户的关注列表
    getFolloweUserList: (userId, offset, limit) => {
        const url = `/follow/followees?userId=${userId}&offset=${offset}&limit=${limit}`
        const configs = { "Content-Type": "application/json" };
        return axios.get(url, configs);
    },
    //用户的粉丝列表
    getFollowerUserList: (userId, offset, limit) => {
        const url = `/follow/followers?userId=${userId}&offset=${offset}&limit=${limit}`
        const configs = { "Content-Type": "application/json" };
        return axios.get(url, configs);
    },
    //判断接口返回是否成功
    resIsSuccess: (res) => {
        if (res.code) {
            ElMessage({
                message: res.message,
                type: "success",
                duration: 2000,
            });
            return res.code
        }
        else {
            ElMessage({
                message: res.message,
                type: "error",
                duration: 2000,
            });
            return res.code;
        }
    }
}