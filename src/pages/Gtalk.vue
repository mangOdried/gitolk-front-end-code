  <div
    style="display: flex; flex-direction: column; border-radius: 10px"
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
              <tr>
                <td>相关 : Fate stay night | Tsukihime</td>
              </tr>
              <tr>
                <td>上传者 : {{ gameDate.userName }}</td>
              </tr>
            </thead>
          </tbody>
        </table>
        <div class="star">
          评分: &#x2605; &#x2605; &#x2605; &#x2605; &#x2605;
        </div>
        <button type="button">收藏</button>
        <button type="button">评分</button>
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
    <span class="style-title" ref="target">TALK</span>
    <div class="communicate-btn">
      <button>最新</button>
      <button>热评</button>
    </div>
    <div class="communicate-comment">
      <ul
        class="box-color"
        style="padding: 20px 30px 30px 30px; border-radius: 6px"
      >
        <li
          v-for="comment in comments"
          :key="comment.id"
          class="communicate-comment-comments"
        >
          <strong>{{ comment.userName }}:</strong> <br />
          <div style="padding-top: 5px">{{ comment.comment }}</div>
          <button
            class="like_btn"
            @click="subLikeStatusChanges(comment.id, comment)"
          >
            点赞({{ comment.likesCount }})
          </button>
          <span class="timestamp">{{ comment.createdAt }}</span>
        </li>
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
const { singleDateConversion, dateConversionMethod } = Dates;
const { getGamesDateByid, getCommentById, setComment, likeStatusChange } = Api;
export default {
  props: ["id"],
  data() {
    return {
      newComment: "",
      comments: {},
      gameDate: {},
      pageData: {
        page: 1,
        pageSize: 10,
        id: this.id,
      },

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
        postId: this.id,
      };
      await setComment(commentData)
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
          if (res.code === 1) {
            //日期格式改变
            const createdAt = "createdAt";
            this.comments = res.data.records;
            this.meta.total = res.data.total;
            dateConversionMethod(this.comments, createdAt);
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
    async subLikeStatusChanges(repliesId, comment) {
      const params = {
        repliesId: repliesId,
      };
      await likeStatusChange(params).then((data) => {
        const { data: res } = data;
        if (res.message === "点赞成功") {
          ElMessage({
            message: "点赞成功",
            type: "success",
            duration: 2000,
          });
          comment.likesCount++;
        } else if (res.message === "取消成功") {
          ElMessage({
            message: "取消点赞成功",
            type: "success",
            duration: 2000,
          });
          comment.likesCount--;
        }
      });
    },
  },
};
</script>

<style lang="less">
.gtalk {
  display: flex;
  width: 100%;
  &-img {
    display: flex;
    img {
      justify-content: center;
      align-items: center;
      width: 30vw;
      border-radius: 0.3vw;
    }
  }
  &-table {
    margin-left: 7rem;
    font-size: 2.5rem;
    tr {
      height: 3.5vw;
    }
    td {
      font-size: 1.5rem;
    }
  }
}
.introduce {
  font-size: 1.3rem;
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
    &-comments {
      padding: 10px;
      border-radius: 0.3vw;
      list-style: none;
      margin-top: 1rem;
      font-size: 1.3rem;
      background-color: rgba(204, 207, 223, 0.8);
      .timestamp {
        position: relative;
        float: right;
        font-size: 1.2rem;
      }
      .like_btn {
        border-radius: 0.25vw;
        border-color: transparent;
        cursor: pointer;
        margin-top: 5px;
        padding: 2px;
        font-size: 1rem;
        background-color: rgba(255, 255, 255, 0.8);
      }
      .like_btn:hover {
        background-color: rgba(255, 255, 255, 1);
      }
      .like_btn:active {
        background-color: rgb(162, 162, 162);
      }
    }
  }
}
.form {
  margin-top: 4vw;
  margin-bottom: 4vw;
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
    font-size: 1rem;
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
    font-size: 1.25rem;
    box-shadow: none;
  }
  .el-textarea {
    --el-input-focus-border-color: none;
    --el-input-hover-border-color: none;
  }
}
</style>