<template>
  <div id="login">
    <div class="blank"></div>
    <div class="back">
      <div id="subBlank"></div>
      <div class="title" @click="login">華西系統專案部管理平台</div>
            
    </div>
  </div>
</template>

<script>
export default {
  name: "Login",
  data() {
    return {};
  },

  components: {},

  computed: {},

  methods: {
    login() {
      this.$router.push('/home')
      this.$store.commit('setPathHome')
    }
  },
};
</script>
<style lang='css' scoped>
#login {
  width: 100%;
  height: 100%;
  background-image: url('../assets/images/timg.png');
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
</style>