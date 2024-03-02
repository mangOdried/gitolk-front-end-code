<template>
  <div class="game-list">
    <div
      class="game-list-display box-color style-border"
      id="gamelist"
      v-for="games in perpagedata"
      :key="games.id"
    >
      <h4 class="style-title">
        {{ games.title }} <br />『{{ games.alias }} 』
      </h4>
      <div class="game-list-tag">
        <a href="" v-for="(tag, tagIndex) in games.tags" :key="tagIndex">{{
          tag
        }}</a>
      </div>
      <div class="game-list-img">
        <img :src="null" alt="" />
      </div>
      <div class="game-list-text">
        <p class="style-text">{{ games.introduce }}</p>
      </div>
      <div class="game-list-btn">
        <button type="button" @click="todetial(games.id)">点击查看</button>
      </div>
    </div>
    <div class="example-pagination-block">
      <el-pagination
        small
        background
        layout="prev, pager, next"
        :default-current-page="page"
        :page-size="pageSize"
        :total="meta.total"
        v-model:current-page="page"
        @current-change="handleCurrentChange"
        @size-change="handleCurrentChange"
      />
    </div>
    <el-pagination
      v-model:current-page="currentPage1"
      :page-size="100"
      :small="small"
      :disabled="disabled"
      :background="background"
      layout="total, prev, pager, next"
      :total="1000"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>


<script>
import { Api } from "../api";
import { Dates } from "../utils/date";
const { dateConversionMethod } = Dates;
const { getGamesDate } = Api;
export default {
  name: " GameList",
  data() {
    return {
      page: 2,
      perpagedata: [],
      pageSize: 3,
      meta: {
        total: 3,
      },
    };
  },
  created() {
    //组件实例完成后获取games数据
    this.showList();
  },
  methods: {
    //当前页数改变时
    handleCurrentChange(val) {
      console.log(`当前页: ${val}`);
    },
    //查看详细
    todetial(id) {
      this.$router.push({
        path: "/home/galgames/" + id,
  
      });
    },
    //发送获取分页数据的请求
    async showList() {
      const params = {
        page: this.page,
        pageSize: this.pageSize,
      };
      await getGamesDate(params)
        .then((data) => {
          const res = data.data;
          if (res.code === 1) {
            this.perpagedata = res.data.records;
            //处理日期数据
            dateConversionMethod(this.perpagedata, "released");
            this.meta.total = res.data.total;
          }
        })
        .catch((err) => {
          ElMessage({
            message: "服务器错误",
            type: "error",
            duration: 2000,
          });
        });
    },
  },

  watch: {
    $route(to, from) {
      // 在mounted函数执行的方法，放到该处
      this.$router.go(0);
    },
  },
};
</script>

<style lang="less">
.game-list {
  margin-top: 4vw;
  margin-bottom: 4vw;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  &-display {
    width: 60vw;
    margin-bottom: 40px;
    padding: 2vw;
    box-sizing: border-box;
  }
  .style-title {
    padding-top: 0.8vw;
    padding-bottom: 1vw;
    font-size: 2.5rem;
  }
  &-tag {
    display: flex;
    justify-content: center;
    flex-direction: row;
    a {
      border-radius: 0.25vw;
      margin-left: 1vw;
      font-size: 0.7rem;
      font-weight: 700;
      padding: 0.4vw;
      background-color: #bbebff;
      color: #1c1b1b;
    }
    a:hover {
      color: rgb(22, 146, 223, 0.9);
    }
  }
  &-img {
    img {
      width: 100%;
      margin-top: 20px;
      margin-bottom: 20px;
      box-sizing: border-box;
      border-radius: 3px;
    }
  }
  &-text {
    display: flex;
    justify-content: center;
    box-sizing: border-box;
    padding-top: 10px;
    padding-bottom: 10px;
    border-radius: 3px;
    background-color: rgba(0, 0, 0, 0.4);

    p {
      color: #ffffff;
      margin: 0 20px 0px;
      font-size: 1rem;
    }
  }
  &-btn {
    display: flex;
    justify-content: center;
    button {
      cursor: pointer;
      width: 100px;
      height: 40px;
      margin: 10px 5px 10px;
      background-color: rgba(255, 255, 255, 0.1);
      color: rgb(255, 255, 255, 0.8);
      border-radius: 3px;
      border: none;
      font-size: 1.3rem;
      font-weight: 700;
    }
    button:hover {
      background-color: rgba(255, 255, 255, 0.4);
    }
  }
}
</style>