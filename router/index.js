import { createRouter, createWebHistory } from 'vue-router'
// 导入模块路由（与modules对应）
import authRouter from './modules/authRouter'
import homeRouter from './modules/homeRouter'
import anniversaryRouter from './modules/anniversaryRouter'
import momentRouter from './modules/momentRouter'
import todoRouter from './modules/todoRouter'
import wishRouter from './modules/wishRouter'
import profileRouter from './modules/profileRouter'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // 全局重定向（默认跳首页）
    { path: '/', redirect: '/home' },
    // 注册模块路由
    ...homeRouter,
    ...authRouter,
    ...anniversaryRouter,
    ...momentRouter,
    ...todoRouter,
    ...wishRouter,
    ...profileRouter,
    // 404页面（新增，处理无效路由）
    { path: '/:pathMatch(.*)*', name: 'NotFound', component: () => import('@/components/common/NotFound.vue') }
  ]
})

// 全局路由守卫（如登录拦截：未登录跳登录页）
router.beforeEach((to, from, next) => {
  const isLogin = localStorage.getItem('couple_token') // 从存储获取登录状态
  // 不需要登录的路由（如登录页、404）
  const whiteList = ['/login', '/404']
  if (whiteList.includes(to.path)) {
    next()
    return
  }
  // 未登录且不在白名单，跳登录页
  if (!isLogin) {
    next('/login')
    return
  }
  next()
})

export default router