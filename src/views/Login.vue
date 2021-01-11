<template>
  <div id="login">
    <div class="blank"></div>
    <div class="back">
      <div id="subBlank"></div>
      <div class="title">華西系統專案部管理平台</div>

      <div class="id">
        <el-input
          placeholder="username"
          prefix-icon="el-icon-user"
          v-model="emp_id"
          size="small"
        >
        </el-input>
      </div>

      <div class="password">
        <el-input
          placeholder="password"
          prefix-icon="el-icon-lock"
          v-model="emp_password"
          show-password
          size="small"
        ></el-input>
      </div>

      <div class="domain">
        <el-select
          v-model="domain"
          clearable
          placeholder="domain"
          style="width: 100%"
          ><el-option
            v-for="item in domains"
            :key="item.value"
            :value="item.value"
            size="small"
          >
          </el-option>
        </el-select>
      </div>

      <div class="login-btn">
        <el-button type="primary" plain @click="login">登陸</el-button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Login",
  data() {
    return {
      emp_id: "",
      emp_password: "",
      domain: "",
      domains: [
        {
          value: "WCD",
        },
        {
          value: "WCQ",
        },
        {
          value: "WKS",
        },
      ],
    };
  },

  components: {},

  computed: {},

  methods: {
    login() {
      this.$router.push("/home");
      this.$store.commit("setPathHome");
    },
  },
};
</script>
<style lang='css' scoped>
#login {
  width: 100%;
  height: 100%;
  background-image: url("../assets/images/timg.png");
  background-size: 100% 100%;
  padding: 0px;
  margin: 0px;
}
.blank {
  width: 100%;
  height: 25%;
  /* border: 1px red solid; */
}
.back {
  width: 60%;
  height: 60%;
  /* background-color: rgba(28,86,151,0.7); */
  border-radius: 4%;
  margin-left: 20%;
  top: 10%;
  box-shadow: 10px 10px 10px 10px;
}
#subBlank {
  height: 10%;
  widows: 100;
  /* border: 1px yellow solid; */
}
.title {
  color: white;
  font-size: 2.5rem;
  width: 100%;
  height: 16%;
  text-align: center;
  /* border: 1px red solid; */
}
.id {
  width: 40%;
  line-height: 5vh;
  margin-left: 30%;
  margin-top: 12%;
  /* border: 1px white solid; */
}

.password {
  width: 40%;
  line-height: 5vh;
  margin-left: 30%;
  margin-top: 2%;
  /* border: 1px white solid; */
}
.domain {
  width: 40%;
  line-height: 5vh;
  margin-left: 30%;
  margin-top: 2%;
  /* border: 1px white solid; */
}
/deep/ .domain .el-input__inner {
  height: 32px !important;
}
.login-btn {
  width: 10%;
  font-size: 1.5rm;
  margin-left: 45%;
  margin-top: 3%;
  /* border: 1px red solid; */
}
.el-button {
  font-size: 1.2rem;
  padding: 5px 10px;
  color: #000;
}
</style>