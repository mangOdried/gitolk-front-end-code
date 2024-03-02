<template>
  <div class="box">
    <div class="box-top"></div>
    <div class="box-enter">
      <div class="box-enter-up"></div>
      <div class="box-enter-center">
        <a href="http://localhost:5173/home">进入网站</a>
      </div>
      <div class="box-enter-bottom"></div>
    </div>
    <div class="box-bottom"></div>
  </div>
</template>
  
  <script>
export default {
  name: "cover",

  methods: {
    goToIndex() {
      this.$router.push({
        path: "/home",
      });
    },
  },
};
</script>
  
<style lang="less">
html,
body,
#app {
  height: 100%;
  overflow: hidden;
}
* {
  padding: 0;
  margin: 0;
}
.box {
  height: 100%;
  width: 100%;
  background-image: url(/bj.jpg);
  background-size: cover;
  background-repeat: no-repeat;
  position: absolute;
  overflow: hidden;
  display: flex;

  &-top {
    flex: 1;
  }

  &-bottom {
    flex: 1;
  }
  &-enter {
    flex: 1;
    display: flex;
    flex-direction: column;

    &-up {
      flex: 1.4;
    }
    &-center {
      flex: 1;
    }
    &-bottom {
      flex: 0.1;
    }

    a {
      display: block;
      cursor: pointer;
      height: 45px;
      width: 143px;
      line-height: 45px;
      text-align: center;
      font-size: 20px;
      margin: 10px auto 0;
      background-color: rgba(0, 0, 0, 0.05);
      border-radius: 8px;
      border: 2px solid rgba(0, 0, 0, 0.4);
      color: rgb(49, 125, 128);
      &:hover {
        background-color: rgba(0, 0, 0, 0.1);
      }
      &:active {
        background-color: rgba(0, 0, 0, 0.3);
      }
    }
  }
}
</style>