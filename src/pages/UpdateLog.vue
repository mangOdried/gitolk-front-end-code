<template>
  <div class="log">
    <div class="box-color style-border log-data">
      <h1 class="style-title">2024.3.1</h1>
      <span class="style-text" style="font-size: large">第一次上线测试o.O</span>
    </div>
  </div>
</template>

<script>
export default {
  name: "updatelog",
  components: {},
};
</script>

<style lang="less">
.log {
  display: flex;
  justify-content: center;

  &-data {
    width: 80%;

    span {
      display: block;
      margin-top: 15px;
      margin-left: 10%;
      margin-bottom: 15px;
    }
  }
}
</style>