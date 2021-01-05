import Vue from 'vue'
import Router from 'vue-router'
const Home = () => import('../views/Home')
const Statisticaldetail = () => import('../views/StatisticalDetail')
const StatisticalAnalysis = () => import('../views/StatisticalAnalysis')
const Login = () => import('../views/Login')
Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '',
      component: Login
    },
    {
      path: '/login',
      name: 'login',
      component: Login
    },
    {
      path: '/home',
      name: 'home',
      component: Home
    },
    {
      path: '/statisticaldetail',
      name: 'statisticaldetail',
      component: Statisticaldetail
    },
    {
      path: '/statisticalanalysis',
      name: 'statisticalanalysis',
      component: StatisticalAnalysis
    }
  ]
})
