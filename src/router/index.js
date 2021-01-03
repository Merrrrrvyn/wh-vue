import Vue from 'vue'
import Router from 'vue-router'
const Home = () => import('../views/Home')
const Statisticaldetail = () => import('../views/StatisticalDetail')
const StatisticalAnalysis = () => import('../views/StatisticalAnalysis')
Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '',
      component: Home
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
