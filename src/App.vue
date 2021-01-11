<template>
  <div id="app">
    <div class="header" v-if="$store.state.path === 'home' ">
      <div class="logo"><img src="./assets/images/wistron.png" /></div>
      <div class="title">
        <div class="subtitle">華西系統專案部管理平台</div>
        <div class="user">
          <i class="el-icon-time"></i> <span>{{ date }}</span
          >&nbsp;&nbsp;&nbsp; <i class="el-icon-user"></i>
          <span>{{ userName }}</span
          >&nbsp;&nbsp;&nbsp;
          <el-tooltip
            class="item"
            effect="dark"
            content="登出"
            placement="top-end"
          >
            <i class="el-icon-switch-button" @click="logout"></i>
          </el-tooltip>
          &nbsp;&nbsp;&nbsp;
        </div>
      </div>
    </div>
    <div class="content" v-if="$store.state.path === 'home' ">
      <div class="aside">
        <el-row class="tac">
          <el-col :span="24">
            <el-menu
              :default-active="path"
              class="el-menu-vertical-demo"
              @open="handleOpen"
              @close="handleClose"
              background-color="#545c64"
              text-color="#fff"
              active-text-color="#ffd04b"
              router
            >
              <el-submenu index="home">
                <template slot="title">
                  <span>工時</span>
                </template>
                <el-menu-item-group>
                  <el-menu-item index="home" route="home">工時填寫</el-menu-item>
                  <el-menu-item index="statisticaldetail" route="statisticaldetail"
                    @click="">工時詳情</el-menu-item
                  >
                  <el-menu-item index="statisticalanalysis" route="statisticalanalysis"
                    >工時報表</el-menu-item
                  >
                </el-menu-item-group>
              </el-submenu>

              <el-submenu index="2">
                <template slot="title">
                  <span>項目</span>
                </template>
                <el-menu-item-group>
                  <el-menu-item index="2-1">項目維護</el-menu-item>
                  <el-menu-item index="2-2">項目報表</el-menu-item>
                </el-menu-item-group>
              </el-submenu>

              <el-submenu index="3">
                <template slot="title">
                  <span>維護</span>
                </template>
                <el-menu-item-group>
                  <el-menu-item index="3-1">權限維護</el-menu-item>
                  <el-menu-item index="3-2">欄位維護</el-menu-item>
                </el-menu-item-group>
              </el-submenu>
            </el-menu>
          </el-col>
        </el-row>
      </div>
      <div class="main">
        <router-view />
      </div>
    </div>

    <div class="login" v-if="$store.state.path === 'login' || $store.state.path === null ">
      <router-view />
    </div>

  </div>
</template>

<script>
export default {
  name: "App",
  data() {
    return {
      userName: "Mervyn Ge",
      date: "2020-12-23",
      path: "",
    };
  },
  methods: {
    handleOpen(key, keyPath) {
      console.log(key, keyPath);
    },
    handleClose(key, keyPath) {
      console.log(key, keyPath);
    },
    logout() {
      // this.path = null
      this.$router.push('/login')
      this.$store.commit('setPathLogin')
    }
  },
  created() {
    if (!!window.location.hash.replace(/#\//g, "")) {
      this.path = window.location.hash.replace(/#\//g, "");
    } 
    else {
      this.path = "home";
    }
    console.log('$store.state.path:', this.$store.state.path);
    console.log('path:', this.path);
    this.$store.commit('setPathHome')
  },
};
</script>

<style>
@import "./assets/css/base.css";
#app {
  width: 100%;
  height: 100%;
}

.header {
  width: 100%;
  height: 10%;
  background-color: #545c64;
}
.logo {
  width: 10%;
  height: 100%;
  float: left;
  /* border: 1px red solid; */
}
.logo img {
  width: 100%;
  height: 100%;
}
.title {
  width: 90%;
  height: 100%;
  float: left;
  /* background-color: aquamarine; */
}
.subtitle {
  color: #fff;
  width: 100%;
  height: 70%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
}
.user {
  color: #fff;
  text-align: right;
}
.el-icon-switch-button:hover {
  color: red;
  cursor: pointer;
}
.content {
  width: 100%;
  height: 90%;
}

.aside {
  width: 10%;
  height: 100%;
  float: left;
  background-color: #545c64;
  overflow: auto;
}
.el-menu {
  border-right-width: 0;
}
.el-submenu .el-menu-item {
  min-width: 0px !important;
}

.main {
  width: 90%;
  height: 100%;
  float: left;
}

.login {
  width: 100%;
  height: 100%;
}
</style>
