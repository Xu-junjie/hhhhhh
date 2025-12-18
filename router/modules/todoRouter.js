// todo模块路由：包含未完成待办和已完成待办页面
export default [
  {
    path: '/todo/undone', // 未完成待办路径（原todo.html对应路径）
    name: 'TodoUndone',
    component: () => import('@/modules/todo/views/TodoUndoneView.vue'), // 路由懒加载
    meta: {
      title: '情侣待办清单',
      requireAuth: true // 需要登录才能访问（全局路由守卫拦截）
    }
  },
  {
    path: '/todo/done', // 已完成待办路径（原tododone.html对应路径）
    name: 'TodoDone',
    component: () => import('@/modules/todo/views/TodoDoneView.vue'), // 后续迁移已完成页面
    meta: {
      title: '已完成待办',
      requireAuth: true
    }
  }
];