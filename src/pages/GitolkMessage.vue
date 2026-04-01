<template>
  <div class="messagebox style-box">
    <div class="userlist">
      <el-scrollbar style="max-height: 600px; width: 100%">
        <div class="private-message_system-essage">
          <div
            @click="changeMessageFrom(true)"
            :class="{ selected: select_my_system }"
            class="my_message"
          >
            <el-badge
              style="width: 100%"
              :value="message.totalUnreadCount"
              class="item"
              ><span
                style="width: 100%; align-items: center"
                class="title style-text"
                >我的消息
              </span></el-badge
            >
          </div>
          <div
            @click="changeMessageFrom(false)"
            :class="{ selected: !select_my_system }"
            class="system_message"
          >
            <el-badge
              style="width: 100%"
              :value="message.totalSystemUnreadCount"
              class="item"
              ><span
                style="width: 100%; align-items: center"
                class="title style-text"
                >系统消息
              </span></el-badge
            >
          </div>
        </div>
        <div v-if="select_my_system">
          <div
            class="singleuser"
            @click="todetailMessage(message.conversationId, message)"
            :class="{ selected: message.selected }"
            v-for="message in message.data"
            :key="message.id"
          >
            <el-avatar
              class="avatarImg"
              :src="message.avatarUrl"
              style="margin-right: 15px; min-width: 40px"
            ></el-avatar>
            <div class="usermessage">
              <div class="username">{{ message.userName }}</div>
              <div class="lastmessge">{{ message.content }}</div>
            </div>
            <div class="unread">未读:{{ message.unReadCount }}</div>
          </div>
        </div>
      </el-scrollbar>
    </div>
    <div v-if="select_my_system" class="messagecontent">
      <el-scrollbar
        ref="scrollbar"
        id="scrollbar"
        @scroll="handleScroll($event)"
        style="max-height: 400px"
        wrap-class="scrollbar-wrapper"
      >
        <div class="message-list">
          <div
            v-for="message in detailMessage.data"
            :key="message.id"
            class="message-container"
            :class="{ 'own-message': message.self === true }"
          >
            <!-- <el-avatar :src="message.avatarUrl" size="default"></el-avatar>
              <div class="message-content">{{ message.content }}</div> -->
            <div v-if="!message.self" :key="message.id" class="message-right">
              <el-avatar
                :src="message.avatarUrl"
                size="default"
                class="left_avatar"
              ></el-avatar>
              <div class="content_username">
                <div class="message-username">{{ message.userName }}</div>
                <div class="message-content">{{ message.content }}</div>
              </div>
            </div>
            <div v-else class="message-left">
              <div class="content_username">
                <div class="message-username">{{ message.userName }}</div>
                <div class="message-content">{{ message.content }}</div>
              </div>
              <el-avatar
                :src="message.avatarUrl"
                size="default"
                class="right_avatar"
              ></el-avatar>
            </div>
          </div>
        </div>
      </el-scrollbar>

      <div class="input_box">
        <el-input
          v-model="inputParam.content"
          @keyup.enter="sendMessage()"
          style="width: 100%"
          :rows="6"
          resize="none"
          type="textarea"
          class="inputarea input_message"
        />
        <el-button
          style="align-items: end"
          @click="sendMessage()"
          type="primary"
          >发送</el-button
        >
      </div>
    </div>
    <div v-else class="messagecontent">
      <div class="message-list" style="height: 100%">
        <div class="system_message_list">
          <div class="message-wrapper" v-if="system_message.follow != null">
            <ul>
              <li
                class="message-item follow-message"
                v-for="item in system_message.follow"
                :key="item.message.id"
              >
                <div class="avatar_user">
                  <el-avatar
                    style="cursor: pointer"
                    @click="item.content.userId"
                    :src="item.avatar"
                  ></el-avatar
                  >&nbsp;
                  <p
                    class="style-username"
                    style="cursor: pointer"
                    @click="item.content.userId"
                  >
                    {{ item.username }}&nbsp;
                  </p>
                  关注了你
                </div>
                <p class="date">{{ item.createTime }}</p>
              </li>
            </ul>
          </div>
        </div>
        <div class="system_message_list">
          <div class="message-wrapper" v-if="system_message.like != null">
            <ul>
              <li
                class="message-item follow-message"
                v-for="item in system_message.like"
                :key="item.message.id"
              >
                <div class="avatar_user">
                  <el-avatar
                    style="cursor: pointer"
                    @click="item.content.userId"
                    :src="item.avatar"
                  ></el-avatar
                  >&nbsp;

                  <p
                    style="cursor: pointer"
                    @click="item.content.userId"
                    class="style-username"
                  >
                    {{ item.username }}&nbsp;
                  </p>
                  在
                  <a
                    class="style-post"
                    @click="toPost(item.postId)"
                    style="cursor: pointer"
                    >&nbsp;帖子&nbsp;</a
                  >
                  给你点赞
                </div>
                <p class="date">{{ item.createTime }}</p>
              </li>
            </ul>
          </div>
        </div>
        <div class="system_message_list">
          <div class="message-wrapper" v-if="system_message.comment != null">
            <ul>
              <li
                class="message-item follow-message"
                v-for="item in system_message.comment"
                :key="item.message.id"
              >
                <div class="avatar_user">
                  <el-avatar
                    style="cursor: pointer"
                    @click="toUser(item.content.userId)"
                    :src="item.avatar"
                  ></el-avatar
                  >&nbsp;
                  <router-link
                    class="style-username"
                    :to="`/home/person/${item.message.content.userId}`"
                  >
                    {{ item.username }}&nbsp;
                  </router-link>
                  在
                  <router-link
                    class="style-post"
                    :to="`/home/person/${item.message.content.userId}`"
                  >
                    &nbsp;帖子&nbsp;
                  </router-link>
                  回复了你
                </div>
                <p class="date">{{ item.createTime }}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
 
<script setup>
import { Api } from "../api";
import { Dates } from "../utils/date";
import { useRoute, useRouter } from "vue-router";
import { nextTick, ref, onMounted, reactive, onBeforeUnmount } from "vue";
import SockJS from "sockjs-client/dist/sockjs.min.js";
import { Stomp } from "stompjs/lib/stomp.js";
import { decodeJwtAndGetSubject } from "../utils/jwt_decode";

const { dateConversionMethod } = Dates;
const {
  getSystemMessages,
  getMessages,
  getMessagesDetail,
  sendPrivateMessage,
  messageStatusChange,
} = Api;

//创建路由器
const route = useRoute();
const router = useRouter();
//系统消息
const system_message = reactive({
  like: null,
  comment: null,
  follow: null,
});
//滚动条
const scrollbar = ref(null);
//消息列表数据
const message = reactive({
  data: "",
  totalUnreadCount: "",
});
//选择查看用户消息还是系统消息
const select_my_system = ref(true);
//查看帖子详情
const toPost = (postId) => {
  router.push({ path: `/home/galgames/${postId}` });
};
const toUser = (userId) => {
  router.push({ path: `/home/person/${userId}` });
};

//查看个人消息或系统消息
const changeMessageFrom = (status) => {
  if (status == select_my_system.value) {
    return;
  }

  //查询个人消息
  if (status == true) {
    // clicktoDetail();
  } //查询系统消息
  else {
    // clicktoDetail();
    getSystemMessages()
      .then((systemMesRes) => {
        const { data: res } = systemMesRes;
        system_message.comment = res.data.comment;
        system_message.follow = res.data.follow;
        system_message.like = res.data.like;
        dateConversionMethod(system_message.comment, "createTime");
        dateConversionMethod(system_message.like, "createTime");
        dateConversionMethod(system_message.follow, "createTime");
      })
      .catch((err) => {
        console.log(err);
      });
  }
  select_my_system.value = !select_my_system.value;
};
//当前回话查看第几页数据
const conversationCount = ref(1);
const currentConversationNumber = ref("");
//用户对话消息列表
const detailMessage = reactive({
  data: "",
});
//发送的消息
const inputParam = reactive({
  content: "",
});
const currentConversationId = ref();
//点击列表进入会话重置属性
const clicktoDetail = () => {
  conversationCount.value = 1;
  detailMessage.data = "";
};

//第一次获取详细对话
const firstGetUserMessage = () => {
  getMessages(1, 10)
    .then(async (messagesRes) => {
      const { data: res } = messagesRes;
      message.totalUnreadCount = res.data.totalUnreadCount;
      message.totalSystemUnreadCount = res.data.totalSystemUnreadCount;
      message.data = reversedItems(
        res.data.records.map((comment) => {
          return {
            ...comment,
            selected: false,
          };
        })
      );
      message.data[0].selected = true;
      //状态改变
      const params = reactive({
        conversationId: message.data[0].conversationId,
      });

      messageStatusChange(params);
      //会话详细数据
      await todetailMessage(message.data[0].conversationId, message.data[0]);
    })
    .catch((err) => {
      console.log(err);
    });
};
//进入用户详细对话
const todetailMessage = async (
  conversationId,
  currentMessage,
  isTopGetData
) => {
  //判断是否为同一个会话
  if (currentConversationId.value != conversationId) {
    //更新数据
    clicktoDetail();
    //未读状态改变
    const params = reactive({
      conversationId: conversationId,
    });
    messageStatusChange(params);
    currentConversationId.value = conversationId;
  }
  //不是同一个会话就加一页
  const tempPage = conversationCount.value++;

  //左侧用户栏对象根据传来的对象判断是否改变
  if (currentMessage != null) {
    message.data.forEach((item) => {
      if (item !== currentMessage) {
        item.selected = false; // 将其他消息的选中状态重置为 false
      }
    });
    currentMessage.selected = true; // 切换当前消息的选中状态
  }

  await getMessagesDetail(conversationId, tempPage, 10)
    .then((messageDetailRes) => {
      const { data: res } = messageDetailRes;
      currentConversationNumber.value = res.data.total;
      console.log(res.data);
      if (detailMessage.data == "") {
        detailMessage.data = reversedItems(res.data.records);
      } else {
        const newData = reversedItems(res.data.records);
        detailMessage.data = newData.concat(detailMessage.data);
      }
    })
    .catch((err) => {
      console.log(err);
    });
  if (isTopGetData != null) return;
  else scoToTheBottom();
};
//倒序数组函数
const reversedItems = (items) => {
  return items.slice().reverse();
};
//发送消息
const sendMessage = () => {
  if (inputParam.content == null || inputParam.content == "") {
    ElMessage({
      message: "请输入消息",
      type: "warning",
      duration: 2000,
    });
  }
  inputParam.conversationId = currentConversationId.value;
  sendPrivateMessage(inputParam)
    .then((sendMessageRes) => {
      if (sendMessageRes.data.code == 1) {
        //清空发送框数据
        inputParam.content = "";
        //再查询一次数据
        getMessagesDetail(currentConversationId.value, 1, 10)
          .then((sendAndGetRes) => {
            const { data: res } = sendAndGetRes;
            currentConversationNumber.value = res.data.total;
            detailMessage.data = reversedItems(res.data.records);
          })
          .then(() => {
            //跳到聊天框底部
            scoToTheBottom();
          });
      }
    })
    .catch((err) => {
      console.log(err);
    });
};

//滚动到底部
const scoToTheBottom = () => {
  const scr = document.getElementById("scrollbar");
  scrollbar.value.setScrollTop(scr.scrollHeight);
};
//进入页面获取数据
onMounted(async () => {
  firstGetUserMessage();
  //
});

//往上滚动获取下一页对话
const handleScroll = (event) => {
  // const container = event.target;
  if (event.scrollTop === 0) {
    // loadMoreMessages(); // 滚动到顶部时加载更多消息数据
    if (conversationCount.value < (currentConversationNumber.value % 10) + 1) {
      todetailMessage(currentConversationId.value, null, 1);
    }
  }
};
const headers = {
  Authorization: localStorage.getItem("userToken"),
};
// 创建sockJS对象；
const socket = new SockJS("http://localhost:8080/websocket");

//  创建stomp客户端
const stompClient = Stomp.over(socket);
const userId = ref(decodeJwtAndGetSubject(headers.Authorization));

//stompClient客户端 连接 stomp服务器
stompClient.connect(
  headers, // headers头部信息，添加认证信息
  (success) => {
    // 连接成功： 订阅服务器的地址。为了浏览器可以接收到消息，必须先订阅服务器的地址
    stompClient.subscribe(`/user/${userId.value}/queue/chat`, (msg) => {
      //接收到的消息数据
      console.log(msg);
      let receiveMsg = JSON.parse(msg.body);
      //
      currentConversationNumber.value++;
      detailMessage.data.push(receiveMsg);
      //往下滚动
      setTimeout(() => {
        // 在这里执行滚动操作
        scoToTheBottom();
      }, 100); // 等待 100 毫秒再执行滚动操作
    });
  },
  (err) => {
    // 连接失败的回调
    console.log(失败了);
    this.reconnect(this.socketUrl, this.connectSucceed);
  }
);
onBeforeUnmount(() => {
  // 关闭 WebSocket 连接
  if (stompClient && stompClient.connected) {
    stompClient.disconnect();
    console.log("WebSocket 连接已关闭");
  }
});
</script>
 


<style lang="less" scoped>
* {
  color: white;
}
.messagebox {
  display: flex;
  width: 100%;
  min-width: 800px;
  box-sizing: border-box;
  padding: 40px;
  justify-content: center;
  .title {
    display: block;
    color: rgba(0, 0, 0, 0.8);
    text-align: center;
    font-size: medium;
    box-sizing: border-box;
  }
  .item {
    margin-top: 10px;
    margin-left: -10px;
  }
  .userlist {
    width: 25%;
    min-width: 260px;
    min-height: 600px;

    // border-right: 1px solid #ffffff;
    border-radius: 5px;
    background-color: rgba(201, 200, 200, 0.8);
    display: flex;
    flex-direction: column;
    align-items: center;

    .private-message_system-essage {
      display: flex;

      .my_message {
        width: 100%;
        padding-top: 10px;
        padding-bottom: 20px;
        &:hover {
          background-color: rgba(0, 0, 0, 0.18);
        }
      }
      .system_message {
        width: 100%;
        padding-top: 10px;
        padding-bottom: 20px;
        &:hover {
          background-color: rgba(0, 0, 0, 0.18);
        }
      }
    }

    .singleuser {
      width: 100%;
      box-sizing: border-box;
      display: flex;
      justify-content: space-between; /* 将项目放置在容器内的两端 */
      align-items: center;
      padding: 20px;
      &:hover {
        background-color: rgba(0, 0, 0, 0.18);
      }
      .usermessage {
        min-width: 100px;
        display: flex;
        flex-direction: column;
        justify-content: start;
        align-items: flex-start;
        .username {
          font-size: medium;
          color: #ffffff;
        }
        .lastmessge {
          color: rgb(88, 88, 88);
          font-size: small;
          max-width: 100px; /* 设置容器宽度 */
          white-space: nowrap; /* 避免换行 */
          overflow: hidden; /* 隐藏溢出部分 */
          text-overflow: ellipsis; /* 显示省略号 */
        }
      }
      .unread {
        font-size: small;
        color: rgba(255, 255, 255, 0.5);
      }
    }
  }
  .selected {
    background-color: rgba(0, 0, 0, 0.18);
  }
  .messagecontent {
    width: 75%;
    min-height: 600px;
    display: flex;
    flex-direction: column;
    justify-content: start;
    box-sizing: border-box;
    border-radius: 5px;
    margin-left: 10px;
    background-color: rgba(122, 122, 122, 0.8);
    .system_message_list {
      width: 100%;
      min-height: 30px;

      align-items: center;
      align-content: center;
      font-size: medium;
      border-radius: 5px;
    }
  }
  .message-list {
    height: 65%;
    padding: 40px;
    li {
      list-style: none;
      padding: 10px;
      margin-bottom: 15px;
      background-color: rgba(0, 0, 0, 0.5);
    }
    .avatar_user {
      display: flex;
      align-items: center;
    }
    .message-item {
      border-radius: 5px;
      color: white;
    }

    .date {
      text-align: right;
      font-size: small;
    }
  }
  .message-container {
    font-size: 13px;
    width: 100%;
    display: flex;
    flex-direction: column-reverse;

    margin-bottom: 10px;

    .message-content {
      font-size: small;
      padding: 10px;
      border-radius: 5px;
      margin-top: 10px;
      box-sizing: border-box;
      background-color: rgba(0, 0, 0, 0.5);
    }
    .message-left {
      display: flex;
      align-items: flex-start;
    }
    .message-right {
      display: flex;
      align-items: flex-end;
    }
    .left_avatar {
      margin-right: 10px;
      margin-bottom: 20px;
    }
    .right_avatar {
      margin-left: 10px;
      margin-bottom: 20px;
    }
  }
  .input_box {
    display: flex;
    flex-direction: column;
    align-items: end;
    height: 35%;
    width: 100%;
    padding: 10px;
    box-sizing: border-box;
    border-top: 1px solid rgba(255, 255, 255, 0.5);
    .input_message {
      background-color: transparent;
      margin-bottom: 10px;
    }
  }
  .inputarea {
    min-height: 100px;
    --el-input-bg-color: rgba(158, 158, 158, 0.8);
  }
  // /deep/.el-textarea__inner {
  //   min-height: 100px !important;
  // }
  .el-textarea {
    --el-input-focus-border-color: none;
    --el-input-hover-border-color: none;
  }
  .own-message {
    align-items: flex-end;
    text-align: right;
  }
}
.scrollbar-wrapper {
  max-height: 400px;
}
</style>