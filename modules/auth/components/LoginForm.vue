<template>
  <div class="login-form-card animate-float">
    <h2 class="form-title">情侣登录</h2>
    
    <!-- 登录表单（原loginForm） -->
    <form @submit.prevent="handleSubmit">
      <!-- 用户名输入 -->
      <div class="form-group">
        <label for="username">用户名</label>
        <input
          type="text"
          id="username"
          v-model.trim="username"
          @focus="hideMessage"
          :class="{'border-red-500': isError && !username}"
          placeholder="输入专属用户名"
          required
        >
      </div>
      
      <!-- 密码输入（含显示/隐藏切换） -->
      <div class="form-group">
        <label for="password">密码</label>
        <div class="password-input">
          <input
            :type="showPassword ? 'text' : 'password'"
            id="password"
            v-model.trim="password"
            @focus="hideMessage"
            :class="{'border-red-500': isError && !password}"
            placeholder="输入专属密码"
            required
          >
          <!-- 密码可见性切换（原togglePassword） -->
          <<i 
            class="password-icon"
            :class="showPassword ? 'fa-eye' : 'fa-eye-slash'"
            @click="showPassword = !showPassword"
          ></</i>
        </div>
      </div>
      
      <!-- 提交按钮 -->
      <button type="submit" class="login-btn">登录</button>
      
      <!-- 提示信息（原message/errorMsg/successMsg） -->
      <div class="message-box" v-if="showMessage">
        <p class="error-msg" v-if="isError">用户名或密码错误，请重试～</p>
        <p class="success-msg" v-else>验证通过，即将跳转～</p>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, emit } from 'vue';
import { useStorage } from '@/hooks/useStorage.js'; // 全局hooks：封装localStorage（替代原生localStorage直接操作）

// 状态管理（替代原生DOM元素获取）
const username = ref('');
const password = ref('');
const showPassword = ref(false);
const showMessage = ref(false);
const isError = ref(false);

// 引入全局存储工具（复用逻辑，避免重复代码）
const { setStorage } = useStorage();

// 情侣专属账号密码（原validUsers，后续可迁移到api或store，当前暂存组件内）
const validUsers = [
  { username: 'JIE', password: '12345678', userId: 'jie_user_001' },
  { username: 'HF', password: '12345678', userId: 'hf_user_002' }
];

// 表单提交处理（原loginForm.addEventListener('submit')）
const handleSubmit = () => {
  // 验证用户
  const matchedUser = validUsers.find(
    user => user.username === username.value && user.password === password.value
  );
  
  if (matchedUser) {
    // 登录成功：存储状态（调用全局hooks，替代原生localStorage）
    setStorage('isCoupleLoggedIn', 'true');
    setStorage('coupleUserInfo', JSON.stringify({
      username: matchedUser.username,
      userId: matchedUser.userId,
      loginTime: new Date().getTime()
    }));
    
    // 显示成功提示
    showMessage.value = true;
    isError.value = false;
    
    // 通知父组件（LoginView）触发加载和跳转
    emit('login-success');
  } else {
    // 登录失败：显示错误提示+输入框抖動
    showMessage.value = true;
    isError.value = true;
    
    // 输入框抖動动画（替代原生animate）
    const inputs = document.querySelectorAll('#username, #password');
    inputs.forEach(input => {
      input.animate([
        { transform: 'translateX(0)' },
        { transform: 'translateX(-5px)' },
        { transform: 'translateX(5px)' },
        { transform: 'translateX(-5px)' },
        { transform: 'translateX(0)' }
      ], { duration: 300 });
    });
  }
};

// 输入框获焦：隐藏提示信息（原input.addEventListener('focus')）
const hideMessage = () => {
  showMessage.value = false;
};
</script>

<style scoped>
/* 引入专属CSS文件（原login.css的工具类和专属样式） */
@import './login-form.css';
</style>