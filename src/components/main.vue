<template>
  <!-- 轮播器 -->
  <div class="block text-center main-carousel">
    <el-carousel
      trigger="click"
      class="main-carousel-img"
      :interval="3000"
      arrow="always"
    >
      <el-carousel-item v-for="(item, index) in imgsUrl" :key="index">
        <img class="carouselImg" :src="item.url" />
        <!-- <el-image :src="item.url" :fit="fit" /> -->
      </el-carousel-item>
    </el-carousel>
  </div>
  <!-- 游戏列表 -->
  <div class="game-list">
    <div
      class="game-list-display box-color style-border"
      id="gamelist"
      v-for="games in perpagedata"
      :key="games.id"
    >
      <h4 class="style-title">{{ games.title }}</h4>
      <h5 class="style-alias">『{{ games.alias }}』</h5>
      <div class="game-list-tag">
        <a href="" v-for="(tag, tagIndex) in games.tags" :key="tagIndex">{{
          tag
        }}</a>
      </div>
      <div class="game-list-img">
        <img :src="games.image" alt="" />
      </div>
      <div class="game-list-text">
        <!-- <p class="style-text">{{ games.introduce }}</p> -->
        <el-text line-clamp="3" class="texts">{{ games.introduce }}</el-text>
      </div>
      <div class="game-list-btn">
        <button type="button" @click="todetial(games.id)">点击查看</button>
      </div>
    </div>
    <div>
      <el-pagination
        small
        background
        layout="prev, pager, next"
        :page-size="this.params.pageSize"
        :total="this.params.total"
        v-model:current-page="params.page"
        @current-change="currentChange"
      />
    </div>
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
      perpagedata: [],
      params: {
        page: 1,
        pageSize: 3,
        total: 4,
      },
      imgsUrl: [
        { url: "../../public/photo/1.png" },
        { url: "../../public/photo/2.jpg" },
        { url: "../../public/photo/3.jpg" },
        { url: "../../public/photo/4.jpg" },
      ],
    };
  },
  created() {
    //组件实例完成后获取games数据
    this.showList();
  },
  methods: {
    //查看详细
    todetial(id) {
      this.$router.push({
        path: "/home/galgames/" + id,
        query: { page: "1", pageSize: "10" },
      });
    },
    //获取分页数据
    async showList() {
      if (this.$route.query.page !== undefined) {
        this.params.page = Number(this.$route.query.page);
        this.params.pageSize = Number(this.$route.query.pageSize);
      }
      await getGamesDate(this.params)
        .then((data) => {
          const res = data.data;
          if (res.code === 1) {
            this.perpagedata = res.data.records;
            //处理日期数据
            const released = "released";
            dateConversionMethod(this.perpagedata, released);
            this.params.total = res.data.total;
            window.scrollTo(0, 0);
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
    currentChange() {
      this.$router.push({
        path: `/home`,
        query: { page: this.params.page, pageSize: 3 },
      });
    },
  },
  //监控路由变化
  watch: {
    $route(to, from) {
      this.showList();
    },
  },
};
</script>

<style lang="less">
html {
  scroll-behavior: smooth;
}
.main-carousel {
  * {
    user-select: none;
  }
  display: flex;
  justify-content: center;
  .el-carousel__container {
    border-radius: 3px;
    height: 30vw;
    min-height: 400px;
  }
  .main-carousel-img {
    width: 80%;
    min-width: 800px;
    border-radius: 3px;
    overflow: hidden;
  }

  .carouselImg {
    border-radius: 3px;
    object-fit: cover !important;
    width: 100%;
  }
}
.game-list {
  margin-top: 4vw;
  margin-bottom: 4vw;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;

  &-display {
    display: flex;
    min-width: 800px;
    justify-content: center; /* 水平居中 */
    align-items: center; /* 垂直居中 */
    flex-direction: column;
    width: 80%;
    margin-bottom: 40px;
    padding: 10px;
    box-sizing: border-box;
    border-radius: 5px;
  }
  .style-title {
    padding-top: 0.8vw;
    font-size: 30px;
        padding-bottom: 10px;
  }
  .style-alias {
    padding-bottom: 1vw;
    font-size: 20px;
    color: white;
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
    width: calc(45vw + 16px); /* 设置容器宽度，你可以根据需要调整 */
    min-width: 600px;
    min-height: 450px;
    height: 30vw; /* 设置容器高度，根据宽高比例调整 */
    padding-top: 15px;
    padding-bottom: 15px;
    overflow: hidden;
    img {
      width: 100%;
      height: 100%;
      object-fit: cover; /* 设置为 cover，保持宽高比例并裁剪不适应的部分 */
      object-position: center top; /* 控制图片在容器中的位置，底部居中 */
      // width: 40vw;
      // height: calc(40vw * 9 / 16);
      // object-fit: cover; /* 保持宽高比例，覆盖整个框 */
      box-sizing: border-box;
      border-radius: 3px;
    }
  }
  &-text {
    display: flex;
    justify-content: center;
    min-width: 600px;
    box-sizing: border-box;
    margin: 10px;
    border-radius: 5px;
    background-color: rgba(64, 80, 85, 0.4);
    padding: 8px;

    .texts {
      width: 45vw;
      min-width: 600px;
      // color: #ffffff;
      // font-size: 1rem;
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