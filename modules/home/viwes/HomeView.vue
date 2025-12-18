<template>
  <div class="home-container">
    <!-- 顶部装饰条（原top-decoration） -->
    <div class="top-decoration"></div>
    
    <!-- 退出登录按钮（原logoutBtn，放在NavBar外单独控制） -->
    <button id="logoutBtn" @click="handleLogout">
      <<i class="fa fa-sign-out"></</i> 退出登录
    </button>
    
    <!-- 全局导航栏（公共组件，跨模块复用） -->
    <NavBar title="我们的甜蜜空间" :showBackBtn="false" />
    
    <!-- 首页内容区 -->
    <div class="container">
      <!-- 标题区域（原header-section） -->
      <div class="header-section">
        <h1 class="main-title">欢迎回来，我的爱 💖</h1>
        <p class="slogan">记录每一个甜蜜瞬间，守护我们的小幸福</p>
        
        <!-- 甜蜜文案（全局hooks复用，原sweet-text） -->
        <div id="sweetText" class="sweet-text" :class="{ fade: isFading }">
          {{ currentSweetText }}
        </div>
      </div>
      
      <!-- 情侣头像（模块内组件，原couple-avatar） -->
      <CoupleAvatar />
      
      <!-- 数据概览卡片（模块内组件，原stats-overview） -->
      <StatsOverview :stats="homeStats" />
      
      <!-- 纪念日倒计时卡片（模块内组件，原countdown-card） -->
      <CountdownCard 
        :anniversary="anniversary" 
        @go-to-anniversary="handleGoToAnniversary"
      />
      
      <!-- 功能入口网格（模块内组件，原function-grid） -->
      <FunctionGrid @grid-click="handleGridClick" />
    </div>
    
    <!-- 全局页脚（公共组件，跨模块复用） -->
    <Footer />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useStorage } from '@/hooks/useStorage.js'; // 全局存储hooks
import { useSweetText } from '@/hooks/useSweetText.js'; // 全局甜蜜文案hooks
import { useHomeData } from '../hooks/useHomeData.js'; // 模块内hooks：首页数据逻辑

// 引入公共组件（跨模块复用）
import NavBar from '@/components/common/NavBar.vue';
import Footer from '@/components/common/Footer.vue';

// 引入模块内专属组件
import CoupleAvatar from '../components/CoupleAvatar.vue';
import StatsOverview from '../components/StatsOverview.vue';
import CountdownCard from '../components/CountdownCard.vue';
import FunctionGrid from '../components/FunctionGrid.vue';

// 初始化工具和状态
const router = useRouter();
const { removeStorage } = useStorage();
const { currentSweetText, isFading } = useSweetText(); // 全局甜蜜文案逻辑
const { homeStats, anniversary, fetchHomeData } = useHomeData(); // 首页数据逻辑（含倒计时、统计）

// 页面加载时获取数据（替代原生DOMContentLoaded中的init）
onMounted(async () => {
  await fetchHomeData(); // 从DataCenter拉取数据（后续可改为API请求）
});

// 功能网格点击：跳转对应页面（替代原生goToXXX函数）
const handleGridClick = (target) => {
  const pathMap = {
    anniversary: '/anniversary',
    moment: '/moment',
    todo: '/todo/undone',
    todoDone: '/todo/done',
    wishList: '/wish',
    profile: '/profile'
  };
  router.push(pathMap[target] || '/home');
};

// 跳转纪念日页面（倒计时卡片点击）
const handleGoToAnniversary = () => {
  router.push('/anniversary');
};

// 退出登录（替代原生logout函数）
const handleLogout = () => {
  removeStorage('isCoupleLoggedIn');
  removeStorage('coupleUserInfo');
  router.push('/login');
};
</script>

<style scoped>
/* 引入全局样式（原index.css的基础样式，全局复用） */
@import '@/assets/css/index.css';

/* 首页容器样式 */
.home-container {
  position: relative;
  min-height: 100vh;
  padding-top: 60px; /* 为退出按钮预留空间（原body padding-top） */
}

/* 退出登录按钮（原#logoutBtn，调整位置） */
#logoutBtn {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 99; /* 确保在NavBar之上 */
}

/* 响应式适配（补充原index.css的移动端样式） */
@media (max-width: 480px) {
  .home-container {
    padding-top: 50px;
  }
  
  #logoutBtn {
    padding: 6px 12px;
    font-size: 13px;
    top: 15px;
    right: 15px;
  }
}
</style>