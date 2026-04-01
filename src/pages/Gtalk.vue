  <template>
  <div
    style="
      display: flex;
      flex-direction: column;
      border-radius: 10px;
      min-width: 800px;
    "
    class="box-color box-padding"
  >
    <div class="gtalk">
      <div class="gtalk-img">
        <img :src="gameDate.image" alt="" />
      </div>
      <div class="gtalk-table style-text">
        <table>
          <tbody>
            <thead>
              <div class="style-title">{{ gameDate.title }}</div>
              <tr>
                <td>开发 : {{ gameDate.company }}</td>
              </tr>
              <tr>
                <td>时长 : {{ gameDate.playTime }} h</td>
              </tr>
              <tr>
                <td>平台 : {{ gameDate.platForm }}</td>
              </tr>
              <tr>
                <td>首发 : {{ gameDate.released }}</td>
              </tr>
              <tr>
                <td>
                  标签 :
                  <span
                    style="padding: 5px"
                    v-for="(tag, tagIndex) in gameDate.tags"
                    :key="tagIndex"
                    >{{ tag }}</span
                  >
                </td>
              </tr>
              <!-- <tr>
                <td>相关 : Fate stay night | Tsukihime</td>
              </tr> -->
              <tr>
                <td>上传者 : {{ gameDate.userName }}</td>
              </tr>
            </thead>
          </tbody>
        </table>
        <!-- <div class="star">
          评分: &#x2605; &#x2605; &#x2605; &#x2605; &#x2605;
        </div>
        <button type="button">收藏</button>
        <button type="button">评分</button> -->
      </div>
    </div>
    <div class="introduce style-text">剧情简介: {{ gameDate.introduce }}</div>
  </div>

  <div class="communicate">
    <form @submit.prevent="submitComment" class="form box-color">
      <label>
        <el-input
          v-model="newComment"
          placeholder="写下评论吧，喵"
          type="textarea"
          autosize
          resize="none"
          autocomplete="off"
          class="inputarea"
        />
      </label>
      <button type="submit" class="form-button">提交评论</button>
    </form>
    <div class="communicate-comment">
      <ul
        class="box-color"
        style="padding: 30px; border-radius: 6px; min-width: 800px"
      >
        <div style="margin-bottom: 10px; font-size: 20px">
          评论 {{ commentCount }}
        </div>
        <div
          style="background-color: rgba(204, 207, 223, 0.8); border-radius: 5px"
          class="comment_container"
        >
          <li
            v-for="comment in comments"
            :key="comment.id"
            class="communicate-comment-comments"
          >
            <div class="userNameAndAvatar">
              <el-avatar
                @click="toPersonalDetail(comment.authorId)"
                style="cursor: pointer"
                :src="comment.avatarImg"
              ></el-avatar>
              <span
                style="margin-left: 10px; cursor: pointer"
                @click="toPersonalDetail(comment.authorId)"
                >{{ comment.userName }}</span
              >
            </div>
            <div class="commentAndOperate">
              <div style="padding-top: 5px">{{ comment.comment }}</div>
              <div class="likesAndReplie">
                <span
                  :class="{ 'like-status': comment.likeStatus === 1 }"
                  class="like_btn"
                  style="margin-left: 0"
                  @click="subLikeStatusChanges(comment)"
                >
                  <LikeOutlined />({{ comment.likesCount }})
                </span>
                <div class="reply-form-container">
                  <span class="like_btn" @click="toggleReply(comment.id)">
                    {{ comment.showReply ? "取消回复" : "回复" }}</span
                  >
                </div>
                <span class="timestamp">{{ comment.createdAt }}</span>
              </div>
            </div>

            <!-- 回复输入框 -->
            <div
              v-if="comment.showReply"
              style="display: flex; flex-direction: column; max-width: 450px"
            >
              <el-input
                @keyup.enter="submitReply(comment.id)"
                style="
                  margin-left: 50px;
                  max-width: 400px;
                  min-width: 200px;
                  margin-top: 10px;
                "
                v-model="replyContent"
                type="textarea"
                placeholder="请输入回复内容"
              >
              </el-input>
              <div class="sentreplie_btn" @click="submitReply(comment.id)">
                发送
              </div>
            </div>
            <ul style="margin-left: 50px">
              <li
                style="margin-top: 10px"
                v-for="reply in comment.repliesPage.records"
                :key="reply.id"
              >
                <div class="userNameAndAvatar">
                  <el-avatar
                    @click="toPersonalDetail(reply.authorId)"
                    style="cursor: pointer"
                    :src="reply.avatarImg"
                  ></el-avatar>
                  <span
                    @click="toPersonalDetail(reply.authorId)"
                    style="margin-left: 10px; cursor: pointer"
                    >{{ reply.userName }}
                  </span>
                  &nbsp;
                  <span>{{ reply.targetUser != null ? " 回复 " : "" }}</span>
                  &nbsp;
                  <span
                    @click="toPersonalDetail(reply.targetId)"
                    style="cursor: pointer"
                    >{{
                      reply.targetUser != null ? "" + reply.targetUser : ""
                    }}</span
                  >
                </div>
                <div class="commentAndOperate">
                  <div style="padding-top: 5px">{{ reply.comment }}</div>
                  <div class="likesAndReplie">
                    <span
                      class="like_btn"
                      style="margin-left: 0"
                      :class="{ 'like-status': reply.likeStatus === 1 }"
                      @click="subLikeStatusChanges(reply)"
                    >
                      <LikeOutlined />({{ reply.likesCount }})
                    </span>
                    <div class="reply-form-container">
                      <span
                        class="like_btn"
                        @click="
                          toggleReply2(reply.id, comment.repliesPage.records)
                        "
                      >
                        {{ reply.showReply ? "取消回复" : "回复" }}</span
                      >
                    </div>
                    <span class="timestamp">{{ reply.createdAt }}</span>
                  </div>
                  <div
                    v-if="reply.showReply"
                    style="
                      display: flex;
                      flex-direction: column;
                      max-width: 400px;
                    "
                  >
                    <el-input
                      style="
                        max-width: 400px;
                        min-width: 200px;
                        margin-top: 10px;
                      "
                      @keyup.enter="submitReply(comment.id, reply.authorId)"
                      v-model="replyContent"
                      type="textarea"
                      placeholder="请输入回复内容"
                    >
                    </el-input>
                    <div
                      class="sentreplie_btn"
                      style="margin-left: 0"
                      @click="submitReply(comment.id, reply.authorId)"
                    >
                      发送
                    </div>
                  </div>
                </div>
              </li>
            </ul>
            <div
              style="border-bottom: 1px solid #d3d8dd; margin-top: 14px"
            ></div>
          </li>
        </div>
      </ul>
    </div>
    <div class="pagenation">
      <el-pagination
        small
        background
        layout="prev, pager, next"
        :page-size="pageData.pageSize"
        :total="meta.total"
        v-model:current-page="pageData.page"
        @current-change="currentChange"
      />
    </div>
  </div>
</template>

<script>
import { Api } from "../api";
import { Dates } from "../utils/date";
import { LikeOutlined } from "@ant-design/icons-vue";
const { singleDateConversion, dateConversionMethod } = Dates;
const { getGamesDateByid, getCommentById, sendComment, likeStatusChange } = Api;
export default {
  components: {
    LikeOutlined,
  },
  props: ["id"],
  data() {
    return {
      newComment: "",
      comments: {},
      gameDate: {},
      commentCount: "",
      pageData: {
        page: 1,
        pageSize: 10,
        id: this.id,
      },
      replyContent: "",
      meta: { total: 3 },
    };
  },
  created() {
    this.getDate();
    this.getComments();
  },
  watch: {
    $route(to, from) {
      this.getComments();
    },
  },

  methods: {
    //查看用户空间
    toPersonalDetail(userId) {
      this.$router.push({
        path: "/home/person/" + userId,
      });
    },
    //提交评论
    async submitComment() {
      if (this.newComment === null || this.newComment === "") {
        ElMessage({
          message: "请输入评论",
          type: "error",
          duration: 2000,
        });
        return;
      }
      const commentData = {
        comment: this.newComment,
        entityId: this.id,
        entityType: 1,
        postId: this.id,
      };
      await sendComment(commentData)
        .then((data) => {
          const { data: res } = data;
          if (res.code === 1) {
            ElMessage({
              message: "发送成功",
              type: "success",
              duration: 2000,
            });
            // 清空评论表单
            this.newComment = "";
            //更新评论
            this.getComments();
          }
        })
        .catch((err) => {
          ElMessage({
            message: "发送失败" + err,
            type: "error",
            duration: 2000,
          });
        });
    },
    //获取回复
    async getComments() {
      if (this.$route.query.page !== undefined) {
        this.pageData.page = Number(this.$route.query.page);
      }
      if (this.$route.query.pageSize !== undefined) {
        this.pageData.pageSize = Number(this.$route.query.pageSize);
      }
      await getCommentById(this.pageData)
        .then((data) => {
          const { data: res } = data;
          console.log(res);
          this.commentCount = res.data.total;
          if (res.code === 1) {
            //添加showReply字段（回复框显示
            this.comments = res.data.records.map((comment) => {
              return {
                ...comment,
                showReply: false,
              };
            });

            this.meta.total = res.data.total;
            //日期格式改变
            const createdAt = "createdAt";
            dateConversionMethod(this.comments, createdAt);
            //如果回复不为空
            res.data.records.forEach((record) => {
              // 检查 repliesPage 是否为空
              if (record.repliesPage.total !== 0) {
                record.repliesPage.records = record.repliesPage.records.map(
                  (comment) => {
                    return {
                      ...comment,
                      showReply: false,
                    };
                  }
                );
                dateConversionMethod(record.repliesPage.records, createdAt);
              }
            });
          }
        })
        .catch((err) => {
          console.log(err);
          ElMessage({
            message: "服务器错误",
            type: "error",
            duration: 2000,
          });
        });
    },
    //获取数据
    async getDate() {
      await getGamesDateByid(this.id)
        .then((data) => {
          const { data: res } = data;

          if (res.code === 1) {
            this.gameDate = res.data;
            this.gameDate.released = singleDateConversion(
              this.gameDate.released
            );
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

    //页数改变
    async currentChange() {
      this.$router.push({
        query: { page: this.pageData.page, pageSize: "10" },
      });
      await this.getComments(this.pageData);
      //窗口跳转
      // 使用 this.$refs 获取目标元素
      const target = this.$refs.target;
      // 使用 scrollIntoView 方法滚动到目标元素
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    //点赞状态改变
    async subLikeStatusChanges(reply) {
      const params = {
        id: reply.id,
        entityType: reply.entityType,
        authorId: reply.authorId,
        postId: this.id,
      };
      console.log(params);
      await likeStatusChange(params).then((data) => {
        const { data: res } = data;
        console.log(res);
        if (res.code == 1) {
          reply.likesCount = res.data.likeCount;
          reply.likeStatus = res.data.likeStatus;
        }
      });
    },
    // 切换展开/收起回复
    toggleReply(commentId) {
      // 清空回复内容
      this.replyContent = "";
      // 找到对应评论，并切换显示状态
      const comment = this.comments.find((c) => c.id === commentId);
      comment.showReply = !comment.showReply;
      // 关闭其他评论的回复框
      this.comments.forEach((c) => {
        if (c.id !== commentId) {
          c.showReply = false;
        }
      });
      this.comments.forEach((c) => {
        c.repliesPage.records.forEach((r) => {
          r.showReply = false;
        });
      });
    },
    toggleReply2(replyId, reply) {
      // 清空回复内容
      this.replyContent = "";
      // 找到对应评论，并切换显示状态
      const targetReply = reply.find((c) => c.id === replyId);
      targetReply.showReply = !targetReply.showReply;
      // 关闭其他评论的回复框
      reply.forEach((c) => {
        if (c.id !== replyId) {
          c.showReply = false;
        }
      });
      //其他评论的回复框也关
      this.comments.forEach((c) => {
        c.showReply = false;
      });
    },
    // 提交楼中楼回复
    async submitReply(commentId, targetId) {
      if (
        this.replyContent === null ||
        this.replyContent === "" ||
        commentId == null
      ) {
        ElMessage({
          message: "请输入评论",
          type: "error",
          duration: 2000,
        });
        return;
      }
      console.log(targetId);
      const replieData = {
        comment: this.replyContent,
        targetId: targetId,
        entityId: commentId,
        entityType: 2,
        postId: this.id,
      };
      await sendComment(replieData)
        .then((data) => {
          const { data: res } = data;
          if (res.code === 1) {
            ElMessage({
              message: "发送成功",
              type: "success",
              duration: 2000,
            });
            // 清空评论表单
            this.newComment = "";
            //更新评论
            this.getComments();
          }
        })
        .catch((err) => {
          ElMessage({
            message: "发送失败" + err,
            type: "error",
            duration: 2000,
          });
        });
    },
  },
};
</script>

<style lang="less">
* {
  list-style-type: none;
}
.gtalk {
  display: flex;
  width: 100%;
  &-img {
    display: flex;
    img {
      justify-content: center;
      align-items: center;
      width: 25vw;
      border-radius: 0.3vw;
      min-width: 260px;
    }
  }
  &-table {
    min-width: 300px;
    margin-left: 7rem;
    font-size: 20px;

    tr {
      height: 40px;
      min-height: 100px !important;
    }
    td {
      padding-top: 30px;
      font-size: medium;
    }
  }
}
.introduce {
  font-size: medium;
  margin-top: 2vw;
}
.communicate {
  width: 100%;
  color: #ffffff;

  .pagenation {
    display: flex;
    flex-direction: row;
    justify-content: center;
    margin-bottom: 5vw;
  }

  &-comment {
    margin-bottom: 2vw;
    .comment_container {
      padding: 20px;
    }
    &-comments {
      display: flex;
      flex-direction: column;
      padding-top: 8px;
      list-style: none;
      font-size: medium;
      .userNameAndAvatar {
        color: rgba(0, 0, 0, 0.65);
        display: flex;
        align-items: center;
      }
      .commentAndOperate {
        padding-left: 50px;
      }
      .timestamp {
        margin-left: 20px;
        position: relative;
        float: right;
        font-size: medium;
        color: rgba(25, 21, 21, 0.5);
      }
      .likesAndReplie {
        padding-top: 5px;
        display: flex;
      }
      .like_btn {
        margin-left: 20px;
        font-family: PingFang SC, HarmonyOS_Regular, Helvetica Neue,
          Microsoft YaHei, sans-serif;
        font-size: medium;
        color: rgba(24, 24, 46, 0.5);
        cursor: pointer;
      }
      .sentreplie_btn {
        text-align: right;
        margin-left: 50px;
        margin-top: 5px;
        cursor: pointer;
      }
      .like_btn:hover {
        color: rgb(23, 152, 233);
      }
      .sentreplie_btn:hover {
        color: rgb(23, 152, 233);
      }
      .like-status {
        color: rgb(23, 152, 233);
      }
    }
  }
}
.form {
  min-width: 800px;
  margin-top: 3vw;
  margin-bottom: 3vw;
  padding: 2.8vw 2vw;
  padding-bottom: 3.8vw;
  border-radius: 0.3vw;
  &-button {
    float: right;
    cursor: pointer;
    background-color: rgba(132, 201, 226, 0.8);
    color: rgb(255, 255, 255);
    padding: 0.5vw;
    box-sizing: border-box;
    border: none;
    border-radius: 0.2vw;
    margin-top: 0.7vw;
    font-size: medium;
    &:hover {
      background-color: rgba(0, 174, 236, 1);
    }
    &:active {
      background-color: rgb(0, 107, 145);
      color: rgba(186, 182, 182, 0.5);
    }
  }
  .inputarea {
    --el-input-bg-color: rgba(158, 158, 158, 0.8);
  }
  .el-textarea__inner {
    min-height: 100px !important;
    color: #ffffff !important;
    border-radius: 0.3rem !important;
    padding: 1vw 1vw;
    box-shadow: none;
  }
  .el-textarea {
    --el-input-focus-border-color: none;
    --el-input-hover-border-color: none;
  }
}
</style>