export { userApi } from './user';
export { postApi } from './post';
export { personalLogApi } from './personalLog';
export { followApi } from './follow';
export { messageApi } from './message';
export { tokenApi } from './token';

import { userApi } from './user';
import { postApi } from './post';
import { personalLogApi } from './personalLog';
import { followApi } from './follow';
import { messageApi } from './message';
import { tokenApi } from './token';

export function showApiResult(res) {
    const type = res.code ? 'success' : 'error';
    ElMessage({ message: res.message, type, duration: 2000 });
    return res.code;
}

/**
 * @deprecated Use domain-specific API modules instead
 */
export const Api = {
    userLogIn: userApi.login,
    userSignIn: userApi.register,
    userLogout: userApi.logout,
    getAvatar: userApi.getAvatar,
    getOthersAvatar: userApi.getOtherAvatar,
    updatePersonalSignNature: userApi.updateSignature,
    indexUsers: userApi.search,

    getGamesDate: postApi.getGamesList,
    getGamesDateByid: postApi.getGameById,
    getCommentById: postApi.getReplies,
    sendComment: postApi.sendComment,
    likeStatusChange: postApi.changeLikeStatus,
    uploadPost: postApi.upload,
    indexPost: postApi.search,

    uploadPersonalLog: personalLogApi.upload,
    getPersonalLogs: personalLogApi.getList,
    getPersonalLogById: personalLogApi.getById,
    updatePersonLog: personalLogApi.update,
    deletePersonalLogById: personalLogApi.delete,
    sentPersonalLogImg: personalLogApi.uploadImage,

    followUser: followApi.followUser,
    getFollowStatus: followApi.getStatus,
    getFolloweUserList: followApi.getFollowees,
    getFollowerUserList: followApi.getFollowers,

    getMessages: messageApi.getList,
    getSystemMessages: messageApi.getSystemMessages,
    getMessagesDetail: messageApi.getDetail,
    sendPrivateMessage: messageApi.send,
    messageStatusChange: messageApi.markAsRead,

    getToken: tokenApi.get,

    resIsSuccess: showApiResult,
};
