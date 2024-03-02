<template>
  <div>
    <div class="person">
      <el-row>
        <el-col :span="3">
          <el-avatar :size="avatarSize" :src="imgUrl" :key="count"></el-avatar>
        </el-col>
        <el-col :span="30">
          <div class="person-username">{{ userName }}</div>
          <div style="margin-top: 5px; font-size: 1rem">
            个性签名：
            <el-input
              :disabled="isSignNature"
              style=""
              maxlength="30"
              size="small"
              v-model="signNature.signNature"
              @blur="updateSignNature"
            />
          </div>
        </el-col>
      </el-row>
    </div>

    <!-- <div class="publicGames">
      <h2 style="font-weight: normal">{{ userName }}发布的Games</h2>
      <div class="publicGames-detail">
        <div class="publicGames-game">
          <img class="publicGames-img" src="/public/初回版.jpg" alt="" />
          <span class="publicGames-name" onclick="">魔法使之夜</span>
        </div>
      </div>
    </div> -->
    <div class="personalLogs">
      <h2 style="font-weight: 500" ref="targetElement">
        {{ userName }}发布的日志
      </h2>
      <div
        class="personalLogs-log"
        v-for="item in richTextContents.textContent"
        :key="item.id"
      >
        <p>
          <strong style="font-size: 1.5rem">User ID:{{ item.userId }}</strong>
        </p>
        <p>
          <strong>创建时间:{{ item.createdAt }}</strong>
        </p>
        <div class="" v-html="item.text"></div>
      </div>
      <el-pagination
        style="margin-top: 20px"
        small
        background
        layout="prev, pager, next"
        :page-size="params.pageSize"
        :total="params.total"
        v-model:current-page="params.page"
        @current-change="currentChange"
      />
    </div>
    <div class="functionsButton">
      <button
        v-if="isSelf"
        class="posting-button"
        @click="dialogFormVisible = true"
      >
        发帖</button
      ><button v-if="isSelf" @click="btnUpload" class="posting-button">
        上传头像
      </button>
    </div>

    <div class="posting">
      <span style="font-size: 2rem; margin-bottom: 10px">创建日志</span>
      <el-form
        size="small"
        label-width="1000px"
        ref="blob"
        :model="blobForm"
        label-positon="left"
      >
        <Editor
          v-model="blobForm.text"
          api-key="ipl5c4nvtx8ac5m5cwd22a7fhsh82tcvyvids7pjvglh5s0q"
          :init="init"
          :key="tinymceFlag"
        ></Editor
      ></el-form>
      <button
        @click="submitForm"
        class="posting-button"
        style="height: 40px; width: 60px; margin-top: 10px; font-size: 16px"
      >
        发表
      </button>

      <el-dialog v-model="dialogFormVisible" title="发布帖子">
        <el-form :model="form">
          <el-form-item
            label="中文俗称"
            prop="title"
            :rules="[
              { required: true, message: '中文俗称不能为空' },
              { max: 30, message: '字数不能超过30' },
            ]"
          >
            <el-input v-model="form.title" />
          </el-form-item>
          <el-form-item
            label="游戏名"
            prop="alias"
            :rules="[
              { required: true, message: '游戏名不能为空' },
              { max: 30, message: '字数不能超过30' },
            ]"
          >
            <el-input v-model="form.alias" />
          </el-form-item>

          <el-form-item
            label="制作组"
            prop="company"
            :rules="[
              { required: true, message: '制作组不能为空' },
              { max: 30, message: '字数不能超过30' },
            ]"
          >
            <el-input v-model="form.company" />
          </el-form-item>
          <el-form-item
            label="发行平台"
            prop="platForm"
            :rules="[{ required: true }]"
          >
            <el-checkbox-group v-model="form.platForm">
              <el-checkbox label="PC" name="platForm" />
              <el-checkbox label="主机" name="platForm" />
            </el-checkbox-group>
          </el-form-item>
          <el-form-item
            label="游戏评级"
            prop="ageRating"
            :rules="[{ required: true }]"
          >
            <el-radio-group v-model="form.ageRating">
              <el-radio label="12+" name="ageRating" />
              <el-radio label="16+" name="ageRating" />
              <el-radio label="18+" name="ageRating" />
            </el-radio-group>
          </el-form-item>

          <el-form-item
            label="游戏标签"
            prop="tag"
            :rules="[{ required: true }]"
          >
            <el-tag
              v-for="tag in form.tag"
              :key="tag"
              style="margin-left: 0.25rem; margin-right: 0.25rem"
              closable
              :disable-transitions="false"
              @close="handleTagClose(tag)"
            >
              {{ tag }}
            </el-tag>
            <el-input
              v-if="inputVisible"
              ref="InputRef"
              v-model="inputValue"
              style="margin-left: 0.25rem; margin-right: 0.25rem"
              size="small"
              @keyup.enter="handleInputConfirm"
              @blur="handleInputConfirm"
            />
            <el-button
              v-else
              style="margin-left: 0.25rem; margin-right: 0.25rem"
              size="small"
              @click="showInput"
            >
              + Tag
            </el-button>
          </el-form-item>

          <el-form-item
            label="游戏时长"
            prop="playTime"
            :rules="[{ required: true }]"
          >
            <el-select v-model="form.playTime" placeholder="请选择">
              <el-option label="短篇(<8h)" value="短篇" />
              <el-option label="中篇(8h~20h)" value="中篇" />
              <el-option label="长篇(>20h)" value="长篇" />
            </el-select>
          </el-form-item>
          <el-form-item
            label="发布日期"
            prop="released"
            :rules="[{ required: true }]"
          >
            <el-date-picker
              v-model="form.released"
              type="date"
              value-format="YYYY-MM-DD"
              placeholder="选择日期"
              style="width: 100%"
              :editable="editable"
            />
          </el-form-item>
          <el-form-item
            label="游戏视觉图"
            prop="temImage"
            :rules="[{ required: true }]"
          >
            <el-button v-if="choiceImg" @click="showImgUpload"
              >选择图片</el-button
            >
            <el-button v-else @click="showImgUpload">重新选择</el-button>
            <img-upload
              v-model="imgDialogVisible"
              v-if="imgDialogVisible"
              @closeImgDialog="closeImgDialog"
              @imgData="getImgData"
            ></img-upload>
          </el-form-item>
          <el-form-item
            label="剧情介绍"
            prop="introduce"
            :rules="[
              { required: true, message: '剧情介绍不能为空' },
              { max: 200, message: '字数不能超过200' },
            ]"
          >
            <el-input type="textarea" rows="3" v-model="form.introduce" />
          </el-form-item>
        </el-form>

        <template #footer>
          <span class="dialog-footer">
            <el-button
              style="font-size: small"
              class="posting-button"
              type="primary"
              @click="submitPost()"
            >
              提交
            </el-button>
          </span>
        </template>
      </el-dialog>
    </div>
    <myUpload
      v-model="show"
      :width="200"
      :height="200"
      url="http://127.0.0.1:8080/users/upload/avatar"
      :headers="headers"
      img-format="png"
      :withCredentials="withCredentials"
      @crop-upload-success="cropUploadSuccess"
      @crop-upload-fail="cropUploadFail"
    ></myUpload>
  </div>
</template>
<script setup>
import ImgUpload from "../components/imgUpload.vue";
import {
  ref,
  onMounted,
  onBeforeUnmount,
  reactive,
  onActivated,
  watchEffect,
  watch,
  nextTick,
} from "vue";
import { methods } from "../utils/isEmpty";
import { Api } from "../api";
import { Dates } from "../utils/date";
import { useRoute, useRouter } from "vue-router";
const { dateConversionMethod } = Dates;
const { isEmptyStr } = methods;
const {
  uploadPersonalLog,
  resIsSuccess,
  getPersonalLogs,
  sentPersonalLogImg,
  getOthersAvatar,
  updatePersonalSignNature,
  uploadPost,
} = Api;

import myUpload from "vue-image-crop-upload"; //图片上传组件导入

import "vue-cropper/dist/index.css";

import tinymce from "tinymce/tinymce"; //tinymce核心文件
import Editor from "@tinymce/tinymce-vue";

import "tinymce/models/dom"; // 引入dom模块。从 Tinymce6，开始必须有此模块导入
import "tinymce/themes/silver"; //默认主题
import "tinymce/icons/default"; //引入编辑器图标icon，不引入则不显示对应图标

import "tinymce/plugins/image"; // 插入上传图片插件
import "tinymce/plugins/wordcount"; // 字数统计插件
import "tinymce/plugins/preview"; //预览

import emitter from "../utils/mitt"; //引入mitt组件

const avatarSize = ref("large"); // 头像初始化时的大小
const imgUrl = ref(""); //存储avatarUrl
const userName = ref(""); //存储用户名
const userId = ref(""); //用户ID
const signNature = reactive({
  signNature: "",
});
const dialogFormVisible = ref(false); //发帖表单打开开关
const formLabelWidth = "140px"; //发游戏贴标签宽度

const imgDialogVisible = ref(false); //上传图片窗口的展示
const choiceImg = ref(true); //选择图片按钮与重新选择转换
const closeImgDialog = () => {
  //关闭上传图片窗口
  imgDialogVisible.value = false;
  choiceImg.value = false;
};
const showImgUpload = () => {
  //打开上传图片窗口
  imgDialogVisible.value = true;
};
const getImgData = (imgData) => {
  form.temImage = imgData; //图片数据子组件传给父组件
};

//个人日志分页
const params = reactive({
  page: 1,
  pageSize: 3,
  total: 10,
  initiatorId: "",
});

//个性签名是否能修改
const isSignNature = ref(true);

//个人日志数据
const richTextContents = reactive({
  textContent: "",
});

//游戏表单数据
const form = reactive({
  title: "",
  alias: "",
  introduce: "",
  company: "",
  platForm: [],
  ageRating: "",
  playTime: "",
  released: "",
  temImage: "",
  tag: [],
});
//移除Tag
const handleTagClose = (tag) => {
  form.tag.splice(form.tag.indexOf(tag), 1);
};
//tag输入值
const inputValue = ref("");
//tag输入框的可视化
const inputVisible = ref(false);
//输入框组件
const InputRef = ref(null);
//可视化输入框并使用nextTick函数（它确保在下一次 DOM 更新后执行回调函数）获取输入框实例再用focus聚焦到输入框
const showInput = () => {
  inputVisible.value = true;
  nextTick(() => {
    InputRef.value.input.focus();
  });
};
//确认tag值后存入数组，清空input值关闭输入框
const handleInputConfirm = () => {
  if (inputValue.value) {
    form.tag.push(inputValue.value);
  }
  inputVisible.value = false;
  inputValue.value = "";
};

//保证富文本框表单刷新
let tinymceFlag = "1";
//头像刷新
let count = 1;
//富文本框日志数据
const blobForm = reactive({
  text: "", //绑定表单内容
});

//上传头像组件的显示与关闭
const show = ref(false);

//判断是否为本人
const isSelf = ref(false);

//日期选择不可编辑
const editable = ref(false);

const judgeIsSelf = async () => {
  //检查localStorage是否为空
  const loginCheck = localStorage.getItem("userToken");
  if (loginCheck == null) {
    ElMessage({
      message: "请登录",
      type: "error",
      duration: 2000,
    });
    router.push({ path: "/home" });
  }
  await getAvatarInPersonalPage();
};

//更新个性签名
const updateSignNature = () => {
  if (
    signNature.signNature == "" ||
    signNature.signNature == undefined ||
    signNature.signNature == null
  ) {
    return;
  } else {
    new Promise((resolve, reject) => {
      updatePersonalSignNature(signNature)
        .then((signNatureRes) => {
          const { data: res } = signNatureRes;
          signNature.value = res.signNature;
          ElMessage({
            message: "更新成功",
            type: "success",
            duration: 2000,
          });
        })
        .catch((err) => {
          ElMessage({
            message: err,
            type: "warning",
            duration: 2000,
          });
        });
    });
  }
};

//发布帖子
const submitPost = async () => {
  if (
    isEmptyStr(form.ageRating) ||
    isEmptyStr(form.alias) ||
    isEmptyStr(form.company) ||
    isEmptyStr(form.introduce) ||
    isEmptyStr(form.platForm) ||
    isEmptyStr(form.playTime) ||
    isEmptyStr(form.released) ||
    isEmptyStr(form.title) ||
    isEmptyStr(form.tag) ||
    form.temImage == null
  ) {
    ElMessage({
      message: "请填写完整",
      type: "warning",
      duration: 2000,
    });
    return;
  }

  //日期格式转换
  console.log(form.released);
  form.released = new Date(form.released).toISOString();

  //把数组数据转换成字符串
  let platForm = "";
  form.platForm.forEach((item) => {
    platForm = item + " " + platForm;
  });

  //将数据全部插入到FormData中
  const params = new FormData();
  for (const key in form) {
    // 检查属性是否为数组
    if (key == "platForm") {
      continue;
    } else if (form[key] instanceof Blob) {
      params.append("temImage", form.temImage, "img.png");
    } else {
      // 非数组直接添加到 FormData
      params.append(key, form[key]);
    }
  }
  params.append("platForm", platForm);
  // 发送请求
  await uploadPost(params)
    .then((response) => {
      const { data: res } = response;
      resIsSuccess(res);
      dialogFormVisible.value = false;
    })
    .catch((err) => {
      ElMessage({
        message: "服务器错误,请稍后重试",
        type: "error",
        duration: 2000,
      });
    });
};

//允许跨域
const withCredentials = ref(true);

//请求头设置
const token = localStorage.getItem("userToken");
const freshToken = localStorage.getItem("freshToken");
const headers = reactive({
  Authorization: token,
  freshToken: freshToken,
});
//上传头像按钮
const btnUpload = () => {
  if (token === null && freshToken === null) {
    ElMessage({
      message: "请登录",
      type: "warning",
      duration: 2000,
    });
    return;
  }
  show.value = !show.value;
};
//头像上传成功回调函数
const cropUploadSuccess = (jsonData, field) => {
  ElMessage({
    message: "上传成功",
    type: "success",
    duration: 2000,
  });
};
//头像上传失败回调函数
const cropUploadFail = (status, field) => {
  console.log("-------- upload fail --------");
  console.log(status);
  ElMessage({
    message: "服务器错误",
    type: "error",
    duration: 2000,
  });
};

//富文本编辑器设置
const init = reactive({
  selector: "#textarea",
  language_url: "../../public/tinymce/langs/zh-Hans.js", // 中文包的存放路径
  language: "zh-Hans", //语言
  skin_url: "../../public/tinymce/skins/ui/oxide", // skin路径
  content_css: "../../public/tinymce/skins/content/default/content.css", //以css文件方式自定义可编辑区域的css样式，css文件需自己创建并引入
  height: 600, //编辑器高度
  width: 800, //宽度
  branding: false, //是否禁用“Powered by TinyMCE”
  menubar: true, //顶部菜单栏显示
  promotion: false, //upgrade隐藏
  plugins: "image preview wordcount",

  toolbar:
    "preview styles codesample Elmessage.bold alignleft aligncenter alignright | undo redo |  formatselect | forecolor | bullist numlist outdent indent | image | removeformat | wordcount   ",

  //图片上传
  images_upload_handler: (blobInfo, success, failure) =>
    new Promise((resolve, reject) => {
      if (blobInfo.blob().size / 1024 / 1024 > 2) {
        reject({ message: "图片大小请控制在 2M 以内", remove: true });
        return;
      } else {
        const img = new FormData();
        img.append("personalLogImg", blobInfo.blob());
        sentPersonalLogImg(img)
          .then((data) => {
            const { data: res } = data;
            if (!resIsSuccess(res)) {
              reject({ message: "服务器错误图片上传失败", remove: true });
            }
            resolve(
              "https://webstorage-1319099693.cos.ap-shanghai.myqcloud.com/" +
                res.data
            );
          })
          .catch((err) => {
            reject({ message: "上传失败" + err, remove: true });
          });
        // const reader = new FileReader();
        // reader.readAsDataURL(blobInfo.blob()); //开始读取指定的Blob中的内容。一旦完成，result属性中将包含一个data: URL 格式的 Base64 字符串以表示所读取文件的内容
        // reader.onload = function () {
        //   //处理load事件。该事件在读取操作完成时触发
        //   resolve(this.result);
        // };
      }
    }),
});
//perlogs当前页数改变
const currentChange = () => {
  router.push({
    path: `/home/person/${route.params.userId}`,
    query: { page: params.page, pageSize: "3" },
  });
  router.afterEach((to, from) => {
    getPersonalLog();
  });
  //窗口跳转
  // 使用 scrollIntoView 方法滚动到目标元素
  if (targetElement.value) {
    targetElement.value.scrollIntoView({ behavior: "smooth" });
  }
};

//获取个人日志
const getPersonalLog = async () => {
  new Promise((resolve, reject) => {
    if (route.query.page !== undefined) {
      params.page = Number(route.query.page);
    }
    if (route.query.pageSize !== undefined) {
      params.pageSize = Number(route.query.pageSize);
    }
    params.initiatorId = route.params.userId;
    getPersonalLogs(params)
      .then((data) => {
        const { data: res } = data;
        params.total = res.data.total;
        richTextContents.textContent = res.data.records;
        dateConversionMethod(richTextContents.textContent, "createdAt");
      })
      .catch((err) => {
        ElMessage({
          message: "服务器错误",
          type: "error",
          duration: 2000,
        });
      });
  });
};

//提交个人日志
const submitForm = async () => {
  if (blobForm.text.length !== 0) {
    const { data: res } = await uploadPersonalLog(blobForm);
    await resIsSuccess(res);
    ElMessage({
      message: "提交成功",
      type: "success",
      duration: 2000,
    });
  } else {
    ElMessage({
      message: "请输入内容",
      type: "error",
      duration: 2000,
    });
  }
};
//响应式更新头像大小
const handleResize = () => {
  // 在这里根据窗口大小来更新头像的大小
  if (window.innerWidth < 844) {
    avatarSize.value = 40; // 窗口较小时的大小
  } else {
    avatarSize.value = 70; // 窗口较大时的大小
  }
};

//创建路由器
const route = useRoute();
const router = useRouter();

//获取当前页面查询的头像
const getAvatarInPersonalPage = () => {
  new Promise((resolve, reject) => {
    const routeParams = {
      id: route.params.userId,
    };
    getOthersAvatar(routeParams)
      .then((data) => {
        const { data: res } = data;
        imgUrl.value = res.data.image;
        userName.value = res.data.userName;
        userId.value = res.data.initiatorId;
        signNature.signNature = res.data.signNature;
        //路径用户id为空或查看的是自己的
        if (routeParams.id == undefined || routeParams.id == userId.value) {
          isSignNature.value = false;
          isSelf.value = true;
        }
        //已登录且查看的是别人的空间
        else if (routeParams.id != userId.value) {
          isSignNature.value = true;
          isSelf.value = false;
        }
      })
      .catch(() => {
        ElMessage({
          message: "服务器错误或未登录",
          type: "error",
          duration: 2000,
        });
        router.push({ path: "/home" });
      });
  });
};
//
const targetElement = ref(null);
onMounted(() => {
  //判断是否为本人查看空间并且加载头像
  judgeIsSelf();
  getPersonalLog();

  // 设置 ref 值为目标元素
  targetElement.value = document.querySelector(
    '#content p[data-ref="targetElement"]'
  );

  //头像更新
  count = Date.now();

  // 在组件挂载后，监听窗口大小的变化并更新头像大小
  window.addEventListener("resize", handleResize);

  // 初始大小监听
  handleResize();
});

onActivated(() => {
  tinymceFlag++;
}),
  // 在组件销毁前移除窗口大小变化的监听
  onBeforeUnmount(() => {
    window.removeEventListener("resize", handleResize);
    emitter.off("imgUrl");
  });
</script>
<style lang="less" scoped>
.crop-container {
  display: flex;
  align-items: center;
}
.crop-box {
  margin: 0 auto;
  width: 700px;
  height: 600px;
}
.crop-preview {
  margin: auto;
  border: 1px dotted #e4e4e4;
  overflow: hidden;
}
.crop-action {
  width: 100px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/deep/.el-form-item__content {
  flex: 2 !important;
}
/deep/.el-input {
  width: 20vw !important;
}

.person {
  padding-top: 2vh;
  padding-left: 2vh;
  padding-bottom: 3vh;
  border-radius: 4px;
  background-color: rgba(255, 255, 255, 0.7);

  &-username {
    padding-top: 1px;
    font-size: 2rem;
  }
}
.functionsButton {
  display: flex;
  flex-direction: row;
  justify-content: start;
  background-color: rgba(255, 255, 255, 0.7);
  padding: 1vw;
  border-radius: 4px;
  margin-top: 2vh;
  button {
    padding: 10px;
    font-size: larger;
    margin-right: 10px;
  }
}
.posting {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.7);
  padding-top: 2vw;
  padding-bottom: 0.5vw;
  border-radius: 4px;
  margin-top: 2vh;
  margin-bottom: 5vh;

  &-button {
    background-color: rgba(132, 201, 226, 0.8);
    border-radius: 3px;
    border: 0;
    cursor: pointer;
    color: aliceblue;
    font-size: 2rem;
    &:hover {
      background-color: rgba(0, 174, 236, 1);
    }
    &:active {
      background-color: rgb(0, 107, 145);
      color: rgba(186, 182, 182, 0.5);
    }
  }
}
/deep/.el-form-item__label {
  color: white !important;
  font-size: 1rem;
}
.personalLogs {
  display: flex;
  flex-direction: column;
  padding-top: 2vh;
  padding-left: 2vw;
  padding-right: 2vw;
  padding-bottom: 1vw;
  border-radius: 4px;
  margin-top: 5vh;
  background-color: rgba(255, 255, 255, 0.7);
  &-log {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 3vh;
    padding-bottom: 4vh;
    padding-left: 5vh;
    padding-right: 5vh;
    margin-top: 3vh;
    margin-bottom: 2vh;
    border-radius: 4px;
    background-color: rgba(0, 0, 0, 0.4);
    p {
      padding-bottom: 5px;
    }
  }
}

.publicGames {
  padding-top: 1vw;
  padding-left: 2vw;
  padding-right: 0vw;
  padding-bottom: 1vw;
  border-radius: 4px;
  background-color: rgba(255, 255, 255, 0.7);
  margin-top: 5vh;
  &-detail {
    margin-top: 2vh;

    display: flex;
    flex-wrap: wrap;
  }

  &-game {
    float: left;
    display: flex;
    flex-direction: column;
    padding-right: 1rem;
    padding-bottom: 1rem;
  }

  &-img {
    border-radius: 3px;
    width: 22.5rem;
    height: 30rem;
    margin-bottom: 5px;
  }
  &-name {
    text-align: center;
    font-size: 1rem;
  }
}
</style>
