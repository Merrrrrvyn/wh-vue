import Vue from 'vue'
import Vuex from 'vuex'

// 1、安裝插件
Vue.use(Vuex)

// 2.創建對象
const store = new Vuex.Store({
    state: {
        path: 'home'
    },
    mutations: {
        setPathLogin(state){
            state.path = 'login'
        },
        setPathHome(state){
            state.path = 'home'
        }
    },
    actions: {

    },
    getters: {

    },
    modules: {

    }
})

// 3.導出store獨享
export default store