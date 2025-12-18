import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import pinia from './store'; // 导入Pinia实例
import './assets/css/index.css'; // 导入全局基础样式
import './assets/css/theme.css'; // 导入主题样式

// 创建Vue应用并挂载插件
const app = createApp(App);
app.use(router); // 使用路由
app.use(pinia); // 使用Pinia状态管理

// 初始化用户状态（从本地存储读取登录信息）
import { useUserStore } from './store/modules/userStore';
const userStore = useUserStore();
userStore.init();

// 初始化业务数据（从本地存储读取）
import { useDataStore } from './store/modules/dataStore';
const dataStore = useDataStore();
dataStore.init();

// 挂载到页面#app元素
app.mount('#app');