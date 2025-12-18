export default [
  {
    path: '/home', // 首页路径（原index.html对应路径）
    name: 'Home',
    component: () => import('@/modules/home/views/HomeView.vue'), // 懒加载
    meta: {
      title: '我们的甜蜜空间',
      requireAuth: true // 需要登录才能访问（全局路由守卫拦截）
    }
  }
];