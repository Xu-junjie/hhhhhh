<template>
  <div class="anniversary-page">
    <!-- 全局导航栏（公共组件，跨模块复用） -->
    <NavBar 
      title="爱情纪念日" 
      :showBackBtn="true"
      @back-click="handleBackToHome"
    />
    
    <!-- 主内容区 -->
    <main class="container">
      <!-- 甜蜜文案区（调用模块内hooks） -->
      <section class="quote-card">
        <i class="fas fa-quote-left text-pink-light"></i>
        <p class="quote-text">{{ currentQuote }}</p>
        <i class="fas fa-quote-right text-pink-light"></i>
      </section>

      <!-- 三列布局：整合3个模块组件 -->
      <div class="content-grid">
        <AnniversaryList
          :anniversary-list="anniversaryList"
          :current-anniversary="currentAnniversary"
          :is-loading="isLoading"
          :format-date="formatDate"
          @select-anniversary="selectAnniversary"
          @clear-form="clearForm"
        />
        
        <AnniversaryForm
          :current-anniversary="currentAnniversary"
          @save-anniversary="saveAnniversary"
          @delete-anniversary="deleteAnniversary"
        />
        
        <AnniversaryDisplay
          :current-anniversary="currentAnniversary"
          :countdown-text="countdownText"
          :format-date="formatDate"
        />
      </div>
    </main>

    <!-- 全局页脚（公共组件，跨模块复用） -->
    <Footer />
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAnniversary } from '../hooks/useAnniversary.js'; // 模块内数据hooks
import { useSweetQuote } from '../hooks/useSweetQuote.js'; // 模块内文案hooks
import { formatDate } from '@/utils/dateUtil.js'; // 全局日期工具

// 引入公共组件（跨模块复用）
import NavBar from '@/components/common/NavBar.vue';
import Footer from '@/components/common/Footer.vue';

// 引入模块内组件
import AnniversaryList from '../components/AnniversaryList.vue';
import AnniversaryForm from '../components/AnniversaryForm.vue';
import AnniversaryDisplay from '../components/AnniversaryDisplay.vue';

// 初始化工具和hooks
const router = useRouter();
const { currentQuote } = useSweetQuote(); // 甜蜜文案逻辑
const {
  anniversaryList,
  currentAnniversary,
  isLoading,
  countdownText,
  loadAnniversaryList,
  selectAnniversary,
  saveAnniversary,
  deleteAnniversary,
  clearForm,
  clearCountdownTimer
} = useAnniversary(); // 纪念日核心逻辑

// 页面加载时初始化数据
onMounted(async () => {
  await loadAnniversaryList();
});

// 页面卸载时清除定时器（避免内存泄漏）
onUnmounted(() => {
  clearCountdownTimer();
});

// 返回首页（替代原生goBackToHome）
const handleBackToHome = () => {
  router.push('/home');
};
</script>

<style scoped>
import '../components/anniversary-styles.css'; // 引入模块专属样式

.anniversary-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #fef7fb 0%, #f0f8fb 100%);
  padding-bottom: 60px; // 为页脚预留空间
}
</style>