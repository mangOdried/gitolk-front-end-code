<template>
  <h1 class="style-title">未完成，开发中~</h1>
  <button @click="sendMessage()">点击发送</button>
</template>

<script setup>
import SockJS from "sockjs-client/dist/sockjs.min.js";
import { Stomp } from "stompjs/lib/stomp.js";

const headers = {
  Authorization: localStorage.getItem("userToken"),
};
// 创建sockJS对象；
const socket = new SockJS("http://localhost:8080/websocket");

//  创建stomp客户端
const stompClient = Stomp.over(socket);
//stompClient客户端 连接 stomp服务器

stompClient.connect(
  headers, // headers头部信息，添加认证信息
  (success) => {
    // 连接成功： 订阅服务器的地址。为了浏览器可以接收到消息，必须先订阅服务器的地址
    stompClient.subscribe(`/queue/chat`, (msg) => {
      //接收到的消息数据
      let receiveMsg = JSON.parse(msg.body);
      console.log("suuuccesss" + receiveMsg);
    });
  },

  (err) => {
    // 连接失败的回调
    console.log(失败了);
    this.reconnect(this.socketUrl, this.connectSucceed);
  }
);

const sendMessage = (message) => {
  console.log(123);
  // 确保 stompClient 已连接
  if (stompClient && stompClient.connected) {
    // 定义要发送的消息内容
    const messageContent = {
      content: message,
      toId: 100001, // 发送者ID，这里假设为100000
    };
    // 使用 stompClient 发送消息到指定地址
    stompClient.send("/ws/chat", headers, JSON.stringify(messageContent));
  } else {
    console.error("连接未建立或已断开，无法发送消息。");
  }
};
</script>

<style>
</style>