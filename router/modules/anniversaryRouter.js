// 纪念日模块路由（与modules/anniversary/views/对应）
export default [
  {
    path: '/anniversary',
    name: 'Anniversary',
    component: () => import('@/modules/anniversary/views/AnniversaryView.vue'), // 路由懒加载
    meta: {
      title: '爱情纪念日',
      requireAuth: true // 需要登录才能访问（全局路由守卫拦截）
    }
  },
  // 预留：纪念日详情页路由（后续可扩展）
  {
    path: '/anniversary/:id',
    name: 'AnniversaryDetail',
    component: () => import('@/modules/anniversary/views/AnniversaryDetail.vue'),
    meta: {
      title: '纪念日详情',
      requireAuth: true
    },
    props: true // 路由参数映射为组件props
  }
];