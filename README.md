src/
├── assets/                # 静态资源（全局共用，新增优化配置）
│   ├── images/            # 图片资源（按用途细分，便于管理）
│   │   ├── avatar/        # 情侣头像专属目录（原avatar1/2.png迁移至此）
│   │   │   ├── couple1.png
│   │   │   └── couple2.png
│   │   ├── background/    # 背景图专属目录（原bg.jpg迁移至此）
│   │   │   └── home-bg.jpg
│   │   └── common/        # 通用图片（如默认封面、空状态图）
│   │       └── default-cover.png
│   ├── icons/             # 独立SVG图标目录（适配vite-plugin-svg-icons按需加载）
│   │   ├── anniversary/   # 纪念日模块图标（如日历、倒计时图标）
│   │   │   ├── calendar.svg
│   │   │   └── countdown.svg
│   │   ├── wish/          # 愿望清单模块图标（如添加、完成图标）
│   │   │   ├── add-wish.svg
│   │   │   └── done-wish.svg
│   │   └── common/        # 通用图标（如返回、编辑、删除）
│   │       ├── back.svg
│   │       └── edit.svg
│   ├── css/               # 全局样式（新增样式规范）
│   │   ├── index.css      # 全局基础样式（重置、通用类，如flex布局、margin/padding工具类）
│   │   ├── theme.css      # 主题样式（统一情侣色值、字体，如粉色系主色、浪漫字体）
│   │   └── mixin.css      # 样式混入（如圆角、阴影、渐变，便于全局复用）
│   └── fonts/             # 自定义字体（新增字体声明，如浪漫手写体）
│       ├── LoveFont.ttf
│       └── font.css       # 字体引入配置
├── modules/               # 核心优化：按业务模块聚合（替代原views+部分business组件，高内聚低耦合）
│   ├── auth/              # 登录授权模块（原LoginView.vue迁移至此，聚合相关逻辑）
│   │   ├── views/         # 模块内页面组件
│   │   │   └── LoginView.vue  # 情侣登录/注册页
│   │   ├── components/    # 模块专属组件（仅登录模块使用，不对外复用）
│   │   │   └── LoginForm.vue  # 登录表单组件（含账号密码/验证码逻辑）
│   │   ├── api/           # 模块专属API（独立管理接口，避免全局API混乱）
│   │   │   └── authApi.js # 登录、注册、登出接口
│   │   └── hooks/         # 模块专属组合式API（仅登录模块复用）
│   │       └── useLoginForm.js # 登录表单验证、提交逻辑
│   ├── home/              # 首页模块（原HomeView.vue迁移至此）
│   │   ├── views/
│   │   │   └── HomeView.vue  # 首页（功能入口、数据概览）
│   │   ├── components/    # 首页专属组件（如功能网格、数据卡片）
│   │   │   ├── FunctionGrid.vue  # 功能入口网格（原business组件迁移，改为模块专属）
│   │   │   └── StatsOverview.vue # 数据概览卡片（原business组件迁移）
│   │   └── hooks/
│   │       └── useHomeData.js # 首页数据加载、统计逻辑（如纪念日倒计时、愿望完成率）
│   ├── anniversary/       # 纪念日模块（原AnniversaryView.vue迁移至此）
│   │   ├── views/
│   │   │   ├── AnniversaryView.vue  # 纪念日列表页（添加/编辑/倒计时）
│   │   │   └── AnniversaryDetail.vue # 新增：纪念日详情页（展示历史记录、回忆）
│   │   ├── components/    # 纪念日专属组件（原CountdownCard.vue迁移，新增详情组件）
│   │   │   ├── CountdownCard.vue  # 纪念日倒计时卡片
│   │   │   ├── AnniversaryForm.vue # 新增：添加/编辑纪念日表单
│   │   │   └── MemoryList.vue     # 新增：纪念日回忆列表（如照片、备注）
│   │   ├── api/
│   │   │   └── anniversaryApi.js  # 纪念日增删改查接口
│   │   └── hooks/
│   │       └── useCountdown.js    # 倒计时逻辑（原hooks迁移，改为模块专属，可复用）
│   ├── moment/            # 甜蜜瞬间模块（原MomentView.vue迁移至此）
│   │   ├── views/
│   │   │   ├── MomentView.vue     # 甜蜜瞬间列表（照片上传/浏览）
│   │   │   └── MomentUpload.vue   # 新增：照片上传页
│   │   ├── components/
│   │   │   ├── MomentList.vue     # 照片列表组件（如瀑布流展示）
│   │   │   └── MomentUploader.vue # 照片上传组件（含预览、裁剪）
│   │   ├── api/
│   │   │   └── momentApi.js       # 照片上传、删除、获取接口
│   │   └── hooks/
│   │       └── useImageUpload.js  # 图片上传逻辑（如压缩、格式验证、进度监听）
│   ├── todo/              # 待办清单模块（原TodoView.vue、TodoDoneView.vue迁移至此）
│   │   ├── views/
│   │   │   ├── TodoUndoneView.vue # 未完成待办（原TodoView.vue重命名，语义更清晰）
│   │   │   └── TodoDoneView.vue   # 已完成待办
│   │   ├── components/
│   │   │   ├── TodoItem.vue       # 待办项组件（新增，替代原无专属组件的情况）
│   │   │   └── TodoFilter.vue     # 待办筛选组件（如按日期、优先级筛选）
│   │   ├── api/
│   │   │   └── todoApi.js         # 待办增删改查、状态切换接口
│   │   └── hooks/
│   │       └── useTodoStatus.js   # 待办状态切换、筛选逻辑
│   ├── wish/              # 愿望清单模块（原WishListView.vue迁移至此）
│   │   ├── views/
│   │   │   └── WishListView.vue   # 愿望清单页（添加/实现）
│   │   ├── components/
│   │   │   ├── WishItem.vue       # 愿望清单项（原business组件迁移，模块专属）
│   │   │   └── WishForm.vue       # 新增：添加/编辑愿望表单
│   │   ├── api/
│   │   │   └── wishApi.js         # 愿望增删改查、实现状态接口
│   │   └── hooks/
│   │       └── useWishStatus.js   # 愿望状态切换、进度计算逻辑
│   └── profile/           # 情侣资料模块（原ProfileView.vue迁移至此）
│       ├── views/
│       │   └── ProfileView.vue    # 情侣资料页（编辑头像、信息）
│       ├── components/
│       │   ├── CoupleAvatar.vue   # 情侣头像组件（原business组件迁移，模块专属）
│       │   └── ProfileForm.vue    # 新增：资料编辑表单（如昵称、纪念日设置）
│       ├── api/
│       │   └── profileApi.js      # 资料查询、修改、头像上传接口
│       └── hooks/
│           └── useAvatarUpload.js # 头像上传逻辑（如裁剪、预览、替换）
├── components/            # 公共组件（仅保留跨模块复用的组件，避免冗余）
│   ├── common/            # 通用基础组件（跨所有模块复用）
│   │   ├── NavBar.vue     # 导航栏（全局统一，支持传入标题、返回按钮）
│   │   ├── Footer.vue     # 页脚（全局统一，如版权信息、情侣标语）
│   │   ├── Loading.vue    # 加载动画（全局共用，支持不同样式，如爱心加载）
│   │   ├── Empty.vue      # 空状态组件（跨模块复用，如无纪念日、无愿望时展示）
│   │   └── Modal.vue      # 弹窗组件（跨模块复用，如确认删除、提示弹窗）
│   └── business-common/   # 业务通用组件（跨2个以上模块复用，非专属）
│       ├── ImagePreview.vue # 图片预览组件（复用在“甜蜜瞬间”“资料头像”模块）
│       └── CountUp.vue      # 数字计数组件（复用在“首页数据概览”“愿望完成率”）
├── router/                # 路由配置（适配模块化结构，新增懒加载+代码分割）
│   ├── index.js           # 路由入口（注册模块路由、全局守卫）
│   └── modules/           # 模块路由拆分（与src/modules对应，便于维护）
│       ├── authRouter.js  # 登录模块路由（如/login）
│       ├── homeRouter.js  # 首页模块路由（如/）
│       ├── anniversaryRouter.js # 纪念日模块路由（如/anniversary、/anniversary/:id）
│       ├── momentRouter.js # 甜蜜瞬间模块路由（如/moment、/moment/upload）
│       ├── todoRouter.js  # 待办模块路由（如/todo/undone、/todo/done）
│       ├── wishRouter.js  # 愿望清单模块路由（如/wish）
│       └── profileRouter.js # 资料模块路由（如/profile）
├── store/                 # 状态管理（Pinia模块化，与业务模块对应）
│   ├── index.js           # Pinia实例创建（注册全局Store）
│   └── modules/
│       ├── appStore.js    # 全局应用状态（如主题切换、加载状态、弹窗控制）
│       ├── userStore.js   # 情侣用户状态（原userStore迁移，如用户信息、登录状态）
│       ├── anniversaryStore.js # 纪念日模块状态（如纪念日列表、当前编辑项）
│       ├── momentStore.js # 甜蜜瞬间模块状态（如照片列表、上传进度）
│       ├── todoStore.js   # 待办模块状态（如未完成/已完成列表、筛选条件）
│       └── wishStore.js   # 愿望清单模块状态（如愿望列表、完成进度）
├── api/                   # 全局API配置（统一接口管理，避免散落在组件中）
│   ├── request.js         # 请求封装（Axios配置，如基础URL、拦截器、错误处理）
│   ├── baseUrl.js         # 环境区分（开发/生产环境URL，避免硬编码）
│   └── commonApi.js       # 全局通用接口（如图片上传到OSS、获取系统公告）
├── utils/                 # 工具函数（仅保留全局通用工具，模块专属工具移至模块hooks）
│   ├── storage.js         # 本地存储工具（封装localStorage/sessionStorage，支持加密）
│   ├── dateUtil.js        # 日期处理（全局通用，如格式化、倒计时计算、日期对比）
│   ├── formatUtil.js      # 格式转换（全局通用，如数字补零、文本截取、价格格式化）
│   ├── validUtil.js       # 验证工具（全局通用，如手机号、邮箱、日期有效性验证）
│   └── imageUtil.js       # 图片工具（全局通用，如图片压缩、格式转换、尺寸计算）
├── hooks/                 # 全局组合式API（跨模块复用的无状态逻辑，模块专属移至模块hooks）
│   ├── useStorage.js      # 存储操作逻辑（全局复用，如获取/设置用户信息）
│   ├── useSweetText.js    # 甜蜜文案切换逻辑（全局复用，如首页问候语、弹窗提示语）
│   ├── useTheme.js        # 主题切换逻辑（全局复用，如白天/黑夜模式、情侣色切换）
│   └── useToast.js        # 提示框逻辑（全局复用，如成功/失败提示，替代window.alert）
├── plugins/               # 新增：第三方插件配置（集中管理，避免散落在main.js）
│   ├── svgIcons.js        # vite-plugin-svg-icons配置（SVG图标按需加载）
│   ├── axios.js           # Axios插件配置（注册全局请求实例）
│   └── vant.js            # 可选：UI组件库配置（如引入Vant的Popup、Picker，按需加载）
├── App.vue                # 根组件（简化，仅保留路由出口、全局导航栏/页脚）
├── main.js                # 入口文件（简化，仅初始化Vue、挂载插件，避免业务逻辑）
└── vite.config.js         # 新增：Vite优化配置（适配架构，提升性能）
    # 核心配置：依赖预构建、代码分割、SVG图标按需加载、资源压缩
