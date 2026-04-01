<template>

  <div
    style="background-color: rgba(255, 255, 255, 0.7)"
    class="style-border container"
  >
    <div
      style="text-align: center; padding: 20px; color: cornsilk"
      class="style-title"
    >
      日志编辑
    </div>
    <div class="box">
      <Editor
        v-model="blobForm.text"
        api-key="ipl5c4nvtx8ac5m5cwd22a7fhsh82tcvyvids7pjvglh5s0q"
        :init="init"
      ></Editor>
    </div>
    <div style="padding-bottom: 20px" class="box">
      <button class="style-button" @click="submitUpdate()">提交修改</button>
    </div>
  </div>
</template>

<script setup>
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
//api接口
import { Api } from "../api";
const {
  getPersonalLogById,
  updatePersonLog,
  sentPersonalLogImg,
  resIsSuccess,
} = Api;

import tinymce from "tinymce/tinymce"; //tinymce核心文件
import Editor from "@tinymce/tinymce-vue";

import "tinymce/models/dom"; // 引入dom模块。从 Tinymce6，开始必须有此模块导入
import "tinymce/themes/silver"; //默认主题
import "tinymce/icons/default"; //引入编辑器图标icon，不引入则不显示对应图标

import "tinymce/plugins/image"; // 插入上传图片插件
import "tinymce/plugins/wordcount"; // 字数统计插件
import "tinymce/plugins/preview"; //预览

import { useRoute, useRouter } from "vue-router";
//创建路由器
const route = useRoute();
const router = useRouter();

//日志表单信息
const blobForm = reactive({
  text: "", //绑定表单内容
  id: "",
});
//提交更新日志
const submitUpdate = () => {
  updatePersonLog(blobForm)
    .then((updateRes) => {
      const { data: res } = updateRes;
      return new Promise((resolve) => {
        ElMessage({
          message: res.message,
          type: "success",
          duration: 1000,
          onClose: () => {
            resolve(); // 当消息提示关闭时，resolve Promise
          },
        });
      });
    })
    .then(() => {
      router.back(); // 在成功消息提示关闭后返回上一页
    })
    .catch((err) => {
      ElMessage({
        message: "发生错误，请稍后重试",
        type: "error",
        duration: 2000,
      });
    });
};

const init = reactive({
  selector: "#textarea",
  language_url: "../../public/tinymce/langs/zh-Hans.js", // 中文包的存放路径
  language: "zh-Hans", //语言
  skin_url: "../../public/tinymce/skins/ui/oxide", // skin路径
  content_css: "../../public/tinymce/skins/content/default/content.css", //以css文件方式自定义可编辑区域的css样式，css文件需自己创建并引入
  height: 700, //编辑器高度
  width: 960, //宽度
  branding: false, //是否禁用“Powered by TinyMCE”
  menubar: true, //顶部菜单栏显示
  promotion: false, //upgrade隐藏
  plugins: "image preview wordcount",

  toolbar:
    "code undo redo restoredraft | image | cut copy paste pastetext | forecolor backcolor bold italic underline strikethrough link anchor | alignleft aligncenter alignright alignjustify outdent indent | \
    styleselect formatselect fontselect fontsizeselect lineheight  | bullist numlist | blockquote subscript superscript removeformat | \
    table media charmap emoticons hr pagebreak insertdatetime print preview | fullscreen | bdmap indent2em lineheight formatpainter axupimgs",
  //图片上传
  images_upload_handler: (blobInfo, success, failure) =>
    new Promise((resolve, reject) => {
      if (blobInfo.blob().size / 1024 / 1024 > 4) {
        reject({ message: "图片大小请控制在 4M 以内", remove: true });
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
      }
    }),
});
onMounted(() => {
  //获取路径日志id
  blobForm.id = route.params.id;
  //根据id拿日志
  getPersonalLogById(blobForm.id)
    .then((logResById) => {
      const { data: res } = logResById;
      blobForm.text = res.data.text;
    })
    .catch((err) => {
      console.log(err);
    });
});
</script>


<style lang="less">
.box {
  display: flex;
  justify-content: center;
  align-content: center;

  margin-top: 10px;
}
.container {
  display: flex;
  justify-content: center;
  align-content: center;
  flex-direction: column;
}
</style>
