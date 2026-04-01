<template>
  <div class="index">
    <div class="search-box">
      <div style="width: 50%">
        <el-input
          v-model="params.keyword"
          placeholder="请输入"
          class="input-with-select"
          @keyup.enter="submit"
        >
          <template #prepend>
            <el-select v-model="select" placeholder="Game" style="width: 90px">
              <el-option label="Game" value="1" />
              <el-option label="用户" value="2" />
            </el-select>
          </template>
          <template #append>
            <el-button @click="submit" :icon="Search" />
          </template>
        </el-input>
      </div>
    </div>
    <div style="width: 100%" class="tag" v-if="select == 1 ? true : false">
      <el-tag
        size="large"
        v-for="tag in params.tag"
        :key="tag"
        style="margin-left: 0.25rem; margin-right: 0.25rem; font-size: larger"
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
        style="
          margin-left: 0.25rem;
          margin-right: 0.25rem;
          width: 120px;
          font-size: large;
        "
        size="large"
        @keyup.enter="handleInputConfirm"
        @blur="handleInputConfirm"
      />
      <el-button
        v-else
        style="margin-left: 0.25rem; margin-right: 0.25rem; font-size: 15px"
        size="default"
        @click="showInput"
      >
        + 标 签</el-button
      >
    </div>
    <div class="tips" v-if="isSearch">
      <el-row justify="center" v-if="indexResult">
        <el-col
          :span="6"
          style="background-color: rgba(0, 0, 0, 0.5); border-radius: 5px"
        >
          <el-card class="card">
            <el-image
              style="height: 20vw"
              fit="cover"
              src="../../public/index.png"
              alt=""
            />
          </el-card>
        </el-col>
        <el-col :span="6" style="background-color: rgba(0, 0, 0, 0.5)">
          <div class="tips-text">
            <div class="card">请输入关键字 <br />以搜索</div>
          </div>
        </el-col>
      </el-row>
      <el-row
        style="
          background-color: rgba(0, 0, 0, 0.5);
          border-radius: 5px;
          padding-top: 20px;
          padding-bottom: 20px;
        "
        justify="center"
        v-else
      >
        <div class="card">没有匹配结果</div>
      </el-row>
    </div>
    <div v-else class="search-result box-color">
      <div v-if="show">
        <div
          class="result-item-user"
          v-for="item in usersData.item"
          :key="item.id"
        >
          <div class="user-avatar">
            <el-avatar :size="80" :src="item.image"></el-avatar>
          </div>
          <div class="user-message">
            <a href="">{{ item.userName }}</a>
            <div class="signNature">
              <el-text size="small" truncated>{{ item.signNature }}</el-text>
            </div>

            <button
              class="style-button"
              style="
                &:hover {
                  background-color: rgba(0, 174, 236, 1);
                }
              "
            >
              关注
            </button>
          </div>
        </div>
      </div>
      <div v-else>
        <div
          class="result-item-game"
          v-for="item in gameData.item"
          :key="item.id"
        >
          <div class="item-image">
            <el-image lazy :fit="fit" :src="item.image"></el-image>
          </div>
          <div class="item-message">
            <el-card class="box-card">
              <div class="text item">{{ item.title }}</div>
              <div class="text item">
                Tag:
                <span v-if="item.tags && item.tags.length > 0">
                  {{ item.tags.join(", ") }}
                </span>
                <span v-else> 暂无标签 </span>
              </div>
              <div class="text item">上传者:{{ item.userName }}</div>
              <div class="text">
                <el-text
                  truncated
                  style="
                    font-size: 1.2rem;
                    color: rgb(153, 153, 153);
                    width: 40vw;
                  "
                >
                  剧情介绍:{{ item.introduce }}
                </el-text>
              </div>
            </el-card>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="!isSearch"
      style="display: flex; margin-top: 20px; justify-content: center"
    >
      <el-pagination
        small
        background
        layout="prev, pager, next"
        :page-size="params.pageSize"
        :total="params.total"
        v-model:current-page="params.page"
        @current-change="currentChange"
      />
    </div>
  </div>
</template>
<script setup>
import { ref, reactive, nextTick } from "vue";
import { Search } from "@element-plus/icons-vue";
import { Api } from "../api";
import { ElMessage } from "element-plus";

//搜索结果为空处理
const indexResult = ref(true);
//导出接口方法
const { indexPost, indexUsers } = Api;
//搜索类型选择绑定
const select = ref("1");
//搜索用户和搜索game区分
const show = ref(false);
//搜索分页数据
const params = reactive({
  keyword: "",
  page: 1,
  pageSize: 5,
  total: 1,
  tag: [],
});
//未搜索时显示
const isSearch = ref(true);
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
//移除Tag
const handleTagClose = (tag) => {
  params.tag.splice(params.tag.indexOf(tag), 1);
};
//确认tag值后存入数组，清空input值关闭输入框
const handleInputConfirm = () => {
  if (inputValue.value) {
    params.tag.push(inputValue.value);
  }
  inputVisible.value = false;
  inputValue.value = "";
};
//当前页数改变
const currentChange = () => {
  submit();
};
//提交检索表单
const submit = async () => {
  if (params.keyword == "" && params.tag == "") {
    ElMessage({
      message: "请输入关键字",
      type: "warning",
      duration: 2000,
    });
    return;
  }
  if (select.value == true) {
    await indexPost(params)
      .then((indexRes) => {
        const { data: res } = indexRes;
        if (res.data.total == 0) {
          indexResult.value = false;
          isSearch.value = true;
          return;
        }
        gameData.item = res.data.records;
        isSearch.value = false;
        show.value = false;
      })
      .catch((err) => {
        console.log(err);
      });
  } else {
    indexUsers(params)
      .then((indexRes) => {
        console.log(indexRes);
        const { data: res } = indexRes;
        if (res.data.total == 0) {
          indexResult.value = false;
          isSearch.value = true;
          return;
        }
        isSearch.value = false;
        usersData.item = res.data.records;
        show.value = true;
      })
      .catch((err) => {
        ElMessage({
          message: "服务器错误",
          type: "error",
          duration: 2000,
        });
      });
  }
};
//
const usersData = reactive({
  item: [],
});
const gameData = reactive({
  item: [],
});
//图像填充方式
const fit = "fill";
</script>
<style lang="less" scoped>
.index {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-content: center;
  margin-bottom: 4vw;
}
.search-box {
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  align-content: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 20px;
}
.tag {
  display: flex;
  justify-content: center;
  align-content: center;
  padding: 0px 0px 20px 0px;
}
.tips {
  .card {
    background-color: transparent;

    border-color: transparent;
    color: #ffffff;
    font-size: 2rem;
  }
  .tips-text {
    height: 100%;
    width: 100%;
    display: flex;
    justify-content: start;
    flex-direction: column;
    padding-top: 40px;
    box-sizing: border-box;
  }
}
.search-result {
  width: 100%;
  padding: 20px 20px 0px 20px;
  box-sizing: border-box;
  border-radius: 7px;
  position: relative;
  .result-item-user {
    display: flex;
    justify-content: start;
    float: left;
    padding: 20px;
    margin-top: 10px;
    margin-left: 20px;
    margin-bottom: 10px;
    height: 12%;
    width: 25%;
    border-radius: 5px;
    background-color: rgba(0, 0, 0, 0.5);
    .user-avatar {
      padding-right: 2vw;
    }
    .user-message {
      display: flex;
      flex-direction: column;
      justify-content: center;
      flex-wrap: wrap;
      font-size: 1.5rem;
      a {
        color: rgba(240, 248, 255, 0.9);
        margin-bottom: 5px;
      }
      button {
        margin-top: 5px;
      }
      .signNature {
        width: 5vw;
      }
    }
  }
  .result-item-game {
    display: flex;
    justify-content: start;
    height: 15vw;
    border-radius: 5px;
    margin-bottom: 20px;
    padding: 20px;
    background-color: rgba(0, 0, 0, 0.5);
    &:hover {
      background-color: rgba(0, 0, 0, 0.8);
    }
    &:active {
      background-color: rgba(0, 0, 0, 0.6);
    }
    .item-image {
      width: 30%;
      overflow: hidden;
    }
    .item-message {
      display: flex;
      flex-direction: column;
      justify-content: space-around;
      background-color: transparent;
      margin-left: 10px;
      border-radius: 5px;

      width: 100%;
      height: 100%;
      .box-card {
        background-color: rgba(0, 0, 0, 0.5);
        color: rgb(153, 153, 153);
      }
      .text {
        font-size: 1.5rem;
        padding: 10px;
      }
    }
  }
}
:deep(.el-input-group__append),
:deep(.el-input-group__prepend) {
  background-color: rgba(0, 48, 48, 0.5);
  color: white;
}
:deep(.el-input__wrapper) {
  background-color: rgba(0, 48, 48, 0.5);
}
</style>