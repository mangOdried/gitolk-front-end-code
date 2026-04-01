<template>
  <div class="login-box">
    <div class="login-box-top">
      <div class="login-box-login" @click="activeL" ref="login">
        <span class="login-router">登录</span>
      </div>
      <div class="login-box-signupDate" @click="activeS" ref="sign">
        <span class="login-router">注册</span>
      </div>
    </div>
    <div class="login-box-bot">
      <!-- 登录 -->
      <el-form
        v-if="flag"
        :model="loginDate"
        label-width="80px"
        style="padding: 20px; padding-right: 60px; padding-top: 40px"
        @keyup.enter="submitForm"
      >
        <el-form-item label="用户名">
          <el-input v-model="loginDate.userName" autocomplete="on"></el-input>
        </el-form-item>
        <el-form-item label="密码">
          <el-input
            v-model="loginDate.password"
            type="password"
            autocomplete="on"
          ></el-input>
        </el-form-item>
        <!-- <a href="javascript:void(0)" class="login-a">忘记密码？</a> -->

        <button class="login-btn" type="button" @click="submitForm">
          登录
        </button>
      </el-form>

      <!-- 注册 -->
      <el-form
        v-else
        ref="signForm"
        @keyup.enter="submitSinInForm('signupDate')"
        style="padding: 20px"
        :model="signupDate"
        :rules="rules"
        label-width="80px"
      >
        <el-form-item prop="email" label="邮箱">
          <el-input v-model="signupDate.email"></el-input>
        </el-form-item>

        <el-form-item prop="username" label="用户名">
          <el-input v-model="signupDate.userName"></el-input>
        </el-form-item>
        <div style="display: flex; flex-direction: row; align-items: center">
          <el-form-item prop="password" label="密码">
            <el-input
              placeholder="6到12位数字或字母的密码"
              :type="eyeset ? 'text' : 'password'"
              v-model="signupDate.password"
              autocomplete="off"
            >
            </el-input>
          </el-form-item>
          <eye-outlined
            style="margin-bottom: 17px"
            @click="eyeset = !eyeset"
            v-if="eyeset"
          />
          <eye-invisible-outlined
            style="margin-bottom: 17px"
            @click="eyeset = !eyeset"
            v-else
          />
        </div>
        <div style="display: flex; flex-direction: row; align-items: center">
          <el-form-item
            prop="checkPass"
            label="确认密码"
            style="display: flex; flex-direction: row"
          >
            <el-input
              :type="eye ? 'text' : 'password'"
              v-model="signupDate.checkPass"
              autocomplete="off"
            >
            </el-input>
          </el-form-item>
          <eye-outlined
            style="margin-bottom: 17px"
            @click="eye = !eye"
            v-if="eye"
          />
          <eye-invisible-outlined
            style="margin-bottom: 17px"
            @click="eye = !eye"
            v-else
          />
        </div>
        <!-- <el-form-item
          label="验证码"
          prop="authcode"
          :rules="{
            required: true,
            message: '验证码不能为空',
            trigger: 'blur',
          }"
        >
          <el-input v-model="signupDate.authcode"></el-input>
        </el-form-item> -->
        <!-- <button class="login-btn login-confirm" type="button">
          获取验证码
        </button> -->
        <div style="width: 100%; display: flex; justify-content: center">
          <button
            class="login-btn"
            style="margin-left: 10px"
            type="button"
            @click="submitSignUpForm"
          >
            注册
          </button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
export default {
  name: "loginwindow",
  // 组件选项...
  components: {
    EyeOutlined,
    EyeInvisibleOutlined,
  },
};
</script>

<script setup  >
//icon图标
import { EyeOutlined, EyeInvisibleOutlined } from "@ant-design/icons-vue";
import { ref, reactive, getCurrentInstance } from "vue";
import { Api } from "../api.js";
//验证规则解构赋值
import { Vertifys } from "../utils/vertify";

const { userLogIn, userSignIn } = Api;

const { passwordCheck, emailCheck, usernameCheck } = Vertifys;
// //axios导入
// const currentInstance = getCurrentInstance();

//定义触发事件（父组件的方法 类似props
const emit = defineEmits(["hide", "loginSuccess", "getUserMessage"]);

//重置表单
const reset = () => {
  signupDate.password = "";
  signupDate.userName = "";
  signupDate.email = "";
  signupDate.checkPass = "";
  loginDate.password = "";
  loginDate.userName = "";
};

// 像 defineExpose 这样的编译器宏不需要导入
defineExpose({
  reset, //向外暴露reset方法重置登录框
});

//密码的显示与隐藏
const openeye = () => {
  eye.value = true;
};
const closeeye = () => {
  eye.value = false;
};

//登录注册框转换
const flag = ref(true);
const login = ref(null);
const sign = ref(null);
const activeL = () => {
  flag.value = true;
  login.value.style.borderBottom = "2px solid #000000";
  sign.value.style.borderBottom = "none";
  reset();
};
const activeS = () => {
  flag.value = false;
  sign.value.style.borderBottom = "2px solid #000000";
  login.value.style.borderBottom = "none";
  reset();
};
//校验规则
const passwordCheck2 = (rule, value, callback) => {
  if (value == "") {
    callback(new Error("请再次输入密码"));
  } else if (value !== signupDate.password) {
    callback(new Error("两次输入密码不一致!"));
  } else {
    callback();
  }
};

const rules = reactive({
  password: [{ validator: passwordCheck, trigger: "blur" }],
  checkPass: [{ validator: passwordCheck2, trigger: "blur" }],
  username: [{ validator: usernameCheck, trigger: "blur" }],
  email: [{ validator: emailCheck, trigger: "blur" }],
});

//登陆数据
const loginDate = reactive({
  password: "",
  userName: "",
});
const signupDate = reactive({
  password: "",
  email: "",
  checkPass: "",
  userName: "",
});
const validateSignupForm = () => {
  const { password, email, checkPass, userName } = signupDate;
  if (!password || !email || !checkPass || !userName) {
    // 有字段为空，返回false表示校验不通过
    ElMessage({
      message: "请输入完整表单",
      type: "warning",
      duration: 2000,
    });
    return false;
  }
  // 所有字段都不为空，返回true表示校验通过
  return true;
};
//密码隐藏与显示
const eye = ref(false);
const eyeset = ref(false);

//登陆表单提交
const submitForm = async () => {
  if (loginDate.password === "" || loginDate.userName === "") {
    console.log(loginDate.userName + ":" + loginDate.password);
    ElMessage({
      message: "请输入账号密码",
      type: "warning",
      duration: 1500,
    });
    return;
  }

  await userLogIn(loginDate)
    .then((response) => {
      const { data: res } = response;
      if (res.code === 1) {
        //隐藏登录框
        emit("hide");

        localStorage.setItem("userToken", res.data.token);
        localStorage.setItem("freshToken", res.data.freshToken);

        //切换掉登录组件
        emit("loginSuccess");
        emit("getUserMessage");
        reset();
        ElMessage({
          message: "登录成功",
          type: "success",
          duration: 2000,
        });
      } else if (res.code === 0) {
        ElMessage({
          message: res.message,
          type: "error",
          duration: 2000,
        });
      }
    })
    .catch((err) => {
      console.log(err);
      ElMessage({
        message: "服务器错误",
        type: "error",
        duration: 2000,
      });
    });
  // const { data: res } = await axios.post(url, datas, configs);
};
//注册表单提交
const submitSignUpForm = async () => {
  if (!validateSignupForm()) {
    return;
  }
  userSignIn(signupDate)
    .then((response) => {
      const { data: res } = response;
      if (res.code === 1) {
        //切换到登录界面
        activeL();
        //重置信息
        reset();
        ElMessage({
          message: "请到邮箱激活账号",
          type: "success",
          duration: 2000,
        });
      } else if (res.code === 0) {
        ElMessage({
          message: res.message,
          type: "error",
          duration: 2000,
        });
      }
    })
    .catch((err) => {
      ElMessage({
        message: "服务器错误",
        type: "error",
        duration: 2000,
      });
      console.log(err);
    });
};
</script>

<style lang="less">
.el-dialog__title {
  color: #ffffff;
}
.el-dialog {
  background-color: rgba(104, 127, 135, 0.9);
}

.login-box {
  display: flex;
  flex-direction: column;
  overflow: auto;
  width: 25vw;
  border-radius: 3px;
  background-color: rgba(167, 209, 229, 0.9);

  &-top {
    flex: 2;
    display: flex;
    background-color: rgba(255, 255, 255, 0.4);
  }
  &-bot {
    flex: 8;
  }
  &-login {
    text-align: center;
    font-size: 20px;
    border-right: 1px solid #ffffff;
    border-bottom: 1px solid #000000;
    border-top-left-radius: 5px;
    flex: 1;
  }
  &-signupDate {
    text-align: center;
    font-size: 20px;
    border-top-right-radius: 5px;

    flex: 1;
  }
  .login-router {
    cursor: pointer;
    font-size: medium;
    display: block;
    box-sizing: border-box;
    padding-top: 10px;
    padding-bottom: 10px;
    height: 100%;
    text-decoration: none;
    color: rgb(0, 0, 0);
  }
  // .login-box-bot {
  //   margin-top: 30px;
  //   margin-right: 30px;
  // }
}

.login-btn {
  margin-left: 50%;
  width: 65px;
  height: 36px;
  font-size: 15px;
  border: none;
  border-radius: 4px;
  background-color: rgba(0, 174, 236, 0.8);
  color: #ffffff;
  &:hover {
    background-color: rgba(0, 174, 236, 1);
  }
  &:active {
    background-color: rgb(0, 107, 145);
    color: rgba(186, 182, 182, 0.5);
  }
}
.login-a {
  text-decoration: none;
  color: rgb(255, 255, 255);
  font-size: smaller;
  padding-left: 10%;
}

.login-confirm {
  margin-left: 30%;
  width: 120px;
}
</style>