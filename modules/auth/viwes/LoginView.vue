<template>
  <div class="login-container">
    <!-- 登录表单（复用LoginForm子组件） -->
    <LoginForm @login-success="handleLoginSuccess" />
    
    <!-- 登录成功加载遮罩（原loaderOverlay） -->
    <div id="loaderOverlay" class="loader-overlay hidden" v-if="isLoading">
      <div class="loader"></div>
      <p class="loading-text">登录成功，正在跳转...</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router'; // Vue路由跳转（替代原生window.location）
import LoginForm from '../components/LoginForm.vue'; // 引入模块内专属组件

// 状态管理（替代原生DOM元素控制显隐）
const isLoading = ref(false);
const router = useRouter();

// 登录成功回调（接收子组件传递的用户信息）
const handleLoginSuccess = () => {
  isLoading.value = true;
  // 2秒后跳转首页（替代原生setTimeout+window.location）
  setTimeout(() => {
    router.push('/home'); // Vue路由跳转，对应router/modules/homeRouter.js的路径
  }, 2000);
};
</script>

<style scoped>
/* 引入登录页专属样式（原login.css，通过@import复用，避免重复） */
@import '@/modules/auth/components/login-form.css';

.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #ff6b8b 0%, #a277ff 100%); /* 原bg-gradient-love */
  padding: 20px;
}

/* 加载遮罩样式（原loaderOverlay） */
.loader-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.loading-text {
  color: white;
  margin-top: 20px;
  font-size: 18px;
  text-shadow: 0 2px 4px rgba(0,0,0,0.1); /* 原text-shadow */
}

/* 加载动画（原loader） */
.loader {
  width: 48px;
  height: 48px;
  border: 5px solid #fff;
  border-bottom-color: #ff6b8b;
  border-radius: 50%;
  animation: rotation 1s linear infinite;
}

@keyframes rotation {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 隐藏类（替代原生classList.add('hidden')） */
.hidden {
  display: none;
}
</style>