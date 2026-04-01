<template>
  <div class="follow_container style-box">
    <ul class="follow_select">
      <li
        :class="{ selected: select.selected }"
        @click="changeFollowList(1)"
        class="followee select_box"
      >
        关注列表
      </li>
      <li
        :class="{ selected: !select.selected }"
        @click="changeFollowList(0)"
        class="follower select_box"
      >
        粉丝列表
      </li>
    </ul>
    <div class="follow_list">
      <div v-if="!select.selected" class="title">我的粉丝</div>
      <div v-else class="title">我的关注</div>
      <el-scrollbar style="max-height: 600px">
        <div v-for="user in userMessage.data" :key="user.id" class="user_list">
          <div class="avatar">
            <el-avatar :size="60" :src="user.avatar"></el-avatar>
          </div>
          <div class="message">
            <span style="margin-bottom: 12px; color: black">{{
              user.userName
            }}</span>
            <span style="font-size: 15px" class="style-text">{{
              user.signNature
            }}</span>
          </div>

          <button
            v-if="user.status"
            :class="{ 'style-backred': user.status === true }"
            @click="follow(user)"
            class="style-button follow_btn"
          >
            取消关注
          </button>
          <button
            v-else
            :class="{ 'style-backred': user.status === true }"
            @click="follow(user)"
            class="style-button follow_btn"
          >
            关注
          </button>
        </div>
      </el-scrollbar>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive, watchEffect, watch } from "vue";
import { Api } from "../api";
const { getFolloweUserList, getFollowerUserList, followUser, getFollowStatus } =
  Api;

//选择器
const select = reactive({
  selected: true,
});
//
const userMessage = reactive({
  data: "",
});
//粉丝列表和关注列表的切换
const changeFollowList = (item) => {
  if (item == 1) {
    followeeUserList();
    select.selected = true;
  } else {
    followerUserList();
    select.selected = false;
  }
};
//关注列表
const followeeUserList = () => {
  getFolloweUserList(100000, 0, 10)
    .then((followUserListRes) => {
      const { data: res } = followUserListRes;
      userMessage.data = res.data.records;
      console.log(userMessage.data);
    })
    .catch((err) => {
      console.log(err);
    });
};
//粉丝列表
const followerUserList = () => {
  getFollowerUserList(100000, 0, 10)
    .then((followUserListRes) => {
      const { data: res } = followUserListRes;
      userMessage.data = res.data.records;
      console.log(res);
    })
    .catch((err) => {
      console.log(err);
    });
};

//关注用户
const follow = (user) => {
  followUser(3, user.userId)
    .then((followRes) => {
      const { data: res } = followRes;
      isFollowTheUser(1, user);
    })
    .catch((err) => {
      console.log(err);
    });
};
//查询是否关注该用户
const isFollowTheUser = (entityType, user) => {
  const params = {
    entityType: entityType,
    entityId: user.userId,
  };
  getFollowStatus(params)
    .then((followStatusRes) => {
      const { data: res } = followStatusRes;
      user.status = res.data;
    })
    .catch((err) => {
      console.log(err);
    });
};

onMounted(() => {
  followeeUserList();
});
</script>

<style lang="less">
.follow_container {
  display: flex;
  width: 100%;
  padding: 40px;
  min-width: 800px;
  background-color: rgba(0, 0, 0, 0.3);

  .follow_select {
    display: flex;
    flex-direction: column;
    border-radius: 5px;
    margin-right: 10px;
    padding-top: 20px;
    background-color: rgba(201, 200, 200, 0.8);
    width: 20%;
    min-width: 200px;
    min-height: 600px;
    .followee {
    }
    .follower {
    }
  }

  .select_box {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 60px;
    box-sizing: border-box;

    &:hover {
      background-color: rgba(0, 0, 0, 0.18);
    }
    font-size: medium;
  }
  .follow_list {
    display: flex;
    flex-direction: column;
    width: 80%;
    padding: 20px;
    border-radius: 5px;
    min-height: 600px;
    background-color: rgba(201, 200, 200, 1);
    .title {
      border-bottom: 1px solid #eee;
      font-size: 1.3rem;
      padding: 10px;
    }
    .user_list {
      display: flex;
      align-items: center;
      align-content: center;
      width: 100%;
      min-height: 40px;
      border-bottom: 1px solid #eee; /* 上方线条样式 */

      .avatar {
        padding-top: 10px;
        padding-bottom: 10px;
        padding-right: 10px;
      }
      .message {
        display: flex;
        flex-direction: column;
        align-content: center;
        justify-content: center;
        width: 100%;
        padding: 10px;
        span {
          font-size: 18px;
        }
      }
      .follow_btn {
        font-size: default;
        min-width: 70px;
      }
    }
  }
}
.selected {
  background-color: rgba(0, 0, 0, 0.18) !important;
}
</style>