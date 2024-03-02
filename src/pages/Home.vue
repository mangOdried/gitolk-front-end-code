<template>
  <!-- 导航栏 -->

  <div class="nav">
    <el-row :gutter="0" align="middle" class="el-rowH">
      <el-col
        :xs="1"
        :sm="2"
        :md="2"
        :lg="4"
        :xl="1"
        :offset="0"
        class="hidden-sm-and-down"
      >
        logo
      </el-col>
      <el-col :xs="3" :sm="3" :md="3" :lg="2" :xl="1" :offset="0" class="">
        <router-link
          :to="{ path: '/home' }"
          class="tab ep-bg-purple grid-content"
          >首页</router-link
        >
      </el-col>
      <el-col :xs="3" :sm="3" :md="3" :lg="2" :xl="1" class="">
        <router-link
          :to="{ path: '/home/index' }"
          class="tab ep-bg-purple grid-content"
          >姬帖吧</router-link
        >
      </el-col>
      <el-col :xs="3" :sm="3" :md="3" :lg="2" :xl="1" class="">
        <router-link
          :to="{ path: '/home/updatelog' }"
          class="tab ep-bg-purple grid-content"
          >更新日志</router-link
        >
      </el-col>
      <el-col :xs="3" :sm="3" :md="3" :lg="2" :xl="1" class="">
        <router-link :to="{}" class="tab grid-content ep-bg-purple"
          >关于本站</router-link
        >
      </el-col>
      <el-col :xs="3" :sm="3" :md="3" :lg="2" :xl="1">
        <router-link :to="{path:'/home/littleJunBook'}" class="tab grid-content ep-bg-purple"
          >小骏书</router-link
        >
      </el-col>
      <el-col :xs="3" :sm="3" :md="3" :lg="2" :xl="1">
        <a
          class="tab grid-content ep-bg-purple"
          style="cursor: pointer"
          @click="handleRouterToPersonal"
        >
          个人主页
        </a>
      </el-col>

      <el-col :xs="3" :sm="2" :md="2" :lg="6" :xl="1" :offset="1">
        <button class="loginButton" @click="login" v-if="sessionFlag">
          登录/注册
        </button>
        <div class="userMessage" v-else>
          <el-avatar :size="avatarSize" :src="userMessage.imageUrl" />
          <div style="color: #ffffff">
            欢迎你 {{ userMessage.userName }} &gt;.&lt;
          </div>
          <button
            @click="loginOut"
            class="loginButton"
            style="background-color: rgb(209, 27, 27)"
          >
            退出
          </button>
        </div>
      </el-col>
    </el-row>
  </div>

  <!-- 内容 -->
  <el-row class="main">
    <!-- 左 -->
    <el-col :lg="3" class="main-asidel hidden-sm-and-down"></el-col>
    <!-- 中 -->
    <el-col :lg="16" class="main-content">
      <router-view></router-view>
    </el-col>
    <!-- 右 -->
    <el-col :lg="4" class="main-asider hidden-sm-and-down"></el-col>
  </el-row>

  <el-dialog
    v-model="show"
    :before-close="handleClose"
    :draggable="true"
    :close-on-click-modal="false"
    title="Welcome to 姬托克-w-"
  >
    <login-window
      ref="child"
      @hide="hide"
      @loginSuccess="loginSuccess"
      @getUserMessage="getUserMessage"
    ></login-window>
  </el-dialog>
</template>
<script>
export default {
  name: "Home",
  components: {
    LoginWindow,
  },
};
</script>

<script setup>
import "element-plus/theme-chalk/display.css";
import LoginWindow from "../components/loginwindow.vue";
import { ref, onMounted, reactive } from "vue";
import { Api } from "../api";
import emitter from "../utils/mitt"; //引入mitt组件
import { useRoute, useRouter } from "vue-router";

const { getAvatar } = Api; //获取接口方法
const show = ref(false); //登录框展示
const child = ref(null); //登录框组件实例
const sessionFlag = ref(true); //登陆状态
const loginSuccess = () => {
  sessionFlag.value = false;
};

//隐藏登录框
const hide = () => {
  show.value = false;
};
//显示登陆框
const login = () => {
  show.value = true;
};
//头像大小
const avatarSize = ref();
const userMessage = reactive({
  imageUrl: "",
  userName: "",
  userId: "",
});
//创建路由
const router = useRouter();
//判断登陆状态是否能进个人空间
const handleRouterToPersonal = () => {
  if (userMessage.userId == "") {
    ElMessage({
      message: "请登录",
      type: "warning",
      duration: 2000,
    });
    router.push({
      path: "/home",
    });
  } else {
    router.push({
      path: `/home/person/${userMessage.userId}`,
      query: { page: 1, pageSize: 3 },
    });
  }
};
//获取头像用户信息
const getUserMessage = async () => {
  const loginCheck = localStorage.getItem("userToken");
  if (loginCheck !== null) {
    await getAvatar()
      .then((data) => {
        const { data: res } = data;
        sessionFlag.value = false;
        userMessage.imageUrl = res.data.image;
        userMessage.userName = res.data.userName;
        userMessage.userId = res.data.id;
      })
      .catch((err) => {
        ElMessage({
          message: "服务器错误",
          type: "warning",
          duration: 2000,
        });
      });
  } else {
    sessionFlag.value = true;
  }
};

onMounted(async () => {
  getUserMessage();
  //发送userId
  emitter.emit("userId", userMessage.userId);
});

//头像响应式更新
const handleResize = () => {
  // 在这里根据窗口大小来更新头像的大小
  if (window.innerWidth < 844) {
    avatarSize.value = 20; // 窗口较小时的大小
  } else {
    avatarSize.value = 40; // 窗口较大时的大小
  }
};

//字体大小自适应
onMounted(() => {
  let width = document.documentElement.clientWidth;
  let fontSize = (width / 1920) * 17;
  document.documentElement.style.fontSize = `${fontSize}px`;
  //加载页面时生效

  window.onresize = () => {
    return (() => {
      let width = document.documentElement.clientWidth;
      let fontSize = (width / 1920) * 17;
      document.documentElement.style.fontSize = `${fontSize}px`; //
      //加载页面时生效
    })();
  };

  // 在组件挂载后，监听窗口大小的变化并更新头像大小
  window.addEventListener("resize", handleResize);

  // 初始大小监听
  handleResize();
});

//退出登录，删除token
const loginOut = () => {
  localStorage.removeItem("userToken");
  localStorage.removeItem("freshToken");
  sessionFlag.value = true;
};

//重置登录框
const handleClose = (done) => {
  child.value.reset();
  done();
};
</script>

<style lang="less">
html {
  overflow: auto !important;
}
body {
  width: 100% !important;

  overflow: auto !important;
  background-image: url(/bj3.jpg);
  background-repeat: no-repeat;
  background-position: center top;
  background-attachment: fixed;
}
#app {
  overflow: auto !important;
  display: flex;
  flex-direction: column;
  position: relative;
}
* {
  padding: 0;
  margin: 0;
}

.main {
  height: 100%;
  margin-top: 10vh;
  display: flex;
  justify-content: center;
}

.el-rowH {
  z-index: 200;
  top: 0;
  width: 100%;
  background-color: rgba(13, 20, 21, 0.3);
  position: fixed;
  height: 3.5vw;

  .el-row:last-child {
    margin-bottom: 0;
  }
  .el-col {
    border-radius: 4px;
    text-align: center;
  }
  //router标签
  .grid-content {
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 0.4vw;
    height: 3.5vw;

    &:hover {
      background-color: rgba(19, 37, 37, 0.9);
    }
  }
  .tab {
    color: azure;
    width: 100%;

    font-size: 1.2rem;
    font-family: Arial, Helvetica, sans-serif;

    text-align: center;
  }
  //头像个人信息
  .userMessage {
    display: flex;
    flex-direction: row;
    align-items: center; //垂直居中
    justify-content: center; //水平居中
  }
  //按钮
  .loginButton {
    cursor: pointer;
    background-color: rgba(132, 201, 226, 0.8);
    font-size: 0.8rem;
    color: rgb(255, 255, 255);
    padding: 0.5rem;
    box-sizing: border-box;
    border: none;
    border-radius: 3px;
    &:hover {
      background-color: rgba(0, 174, 236, 1);
    }
    &:active {
      background-color: rgb(0, 107, 145);
      color: rgba(186, 182, 182, 0.5);
    }
  }
}
</style>