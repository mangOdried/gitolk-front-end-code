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
        :api-key="TINYMCE_API_KEY"
        :init="init"
      ></Editor>
    </div>
    <div style="padding-bottom: 20px" class="box">
      <button class="style-button" @click="submitUpdate()">提交修改</button>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive } from "vue";
import { Api } from "../api";
const { getPersonalLogById, updatePersonLog } = Api;

import tinymce from "tinymce/tinymce";
import Editor from "@tinymce/tinymce-vue";
import "tinymce/models/dom";
import "tinymce/themes/silver";
import "tinymce/icons/default";
import "tinymce/plugins/image";
import "tinymce/plugins/wordcount";
import "tinymce/plugins/preview";

import { useRoute, useRouter } from "vue-router";
import { createTinymceConfig, TINYMCE_API_KEY } from "../config/tinymce";

const route = useRoute();
const router = useRouter();

const blobForm = reactive({
  text: "",
  id: "",
});

const submitUpdate = () => {
  updatePersonLog(blobForm)
    .then((updateRes) => {
      const { data: res } = updateRes;
      return new Promise((resolve) => {
        ElMessage({
          message: res.message,
          type: "success",
          duration: 1000,
          onClose: () => resolve(),
        });
      });
    })
    .then(() => {
      router.back();
    })
    .catch(() => {
      ElMessage({
        message: "发生错误，请稍后重试",
        type: "error",
        duration: 2000,
      });
    });
};

const init = reactive(createTinymceConfig({ height: 700, width: 960 }));

onMounted(() => {
  blobForm.id = route.params.id;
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
