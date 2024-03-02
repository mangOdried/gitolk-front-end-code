<template>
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
</template>

<script>
export default {
  name: "Carousel",
  data() {
    return {
      imgsUrl: [
        { url: "../../public/photo/1.png" },
        { url: "../../public/photo/2.jpg" },
        { url: "../../public/photo/3.jpg" },
        { url: "../../public/photo/4.jpg" },
      ],
    };
  },
};
</script>

<style lang="less" >
* {
  user-select: none;
}

.main-carousel {
  display: flex;
  justify-content: center;
  .el-carousel__container {
    border-radius: 3px;
    height: 35vw;
    width: 60vw;

  }
  .main-carousel-img {
    border-radius: 3px;
    overflow: hidden;
  }

  .carouselImg {
    border-radius: 3px;
    object-fit: cover !important;
    width: 100%;
  }
}
</style>
