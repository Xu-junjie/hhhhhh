// 登录模块路由（与modules/auth/views/LoginView.vue对应）
export default [
  {
    path: '/login', // 登录页路径（原login.html对应路径）
    name: 'Login',
    component: () => import('@/modules/auth/views/LoginView.vue'), // 路由懒加载（优化首屏性能，摘要1/4）
    meta: {
      title: '情侣登录', // 页面标题（用于NavBar显示）
      requireAuth: false // 无需登录即可访问（全局路由守卫判断）
    }
  }
];