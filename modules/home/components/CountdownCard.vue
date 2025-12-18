<template>
  <div class="countdown-card" @click="$emit('go-to-anniversary')">
    <div class="card-header">
      <h3 class="card-title">下一个纪念日</h3>
      <span class="anniversary-name" v-if="anniversary.name">
        {{ anniversary.name }}
      </span>
    </div>
    
    <!-- 倒计时内容（原countdown-content） -->
    <div class="countdown-content" v-if="anniversary.date">
      <div class="countdown-item">
        <p class="countdown-number">{{ days }}</p>
        <p class="countdown-label">天</p>
      </div>
      <div class="countdown-item">
        <p class="countdown-number">{{ hours }}</p>
        <p class="countdown-label">时</p>
      </div>
      <div class="countdown-item">
        <p class="countdown-number">{{ minutes }}</p>
        <p class="countdown-label">分</p>
      </div>
      <div class="countdown-item">
        <p class="countdown-number">{{ seconds }}</p>
        <p class="countdown-label">秒</p>
      </div>
    </div>
    
    <!-- 空状态（原empty-countdown） -->
    <div class="empty-countdown" v-else>
      快去设置你们的专属纪念日吧～
    </div>
    
    <div class="card-footer">点击查看更多纪念日</div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { defineProps, emit } from 'vue';
import { formatNumber } from '@/utils/webUtil.js'; // 全局工具函数

// 接收父组件传递的纪念日数据
const props = defineProps({
  anniversary: {
    type: Object,
    required: true,
    default: () => ({ name: '', date: '' })
  }
});

// 倒计时状态
const days = ref('00');
const hours = ref('00');
const minutes = ref('00');
const seconds = ref('00');
let countdownTimer = null;

// 启动倒计时（原startCountdown函数）
const startCountdown = () => {
  if (!props.anniversary.date) return;
  
  const updateCount = () => {
    const now = new Date();
    const target = new Date(props.anniversary.date);
    const diff = target - now;
    
    if (diff <= 0) {
      days.value = '00';
      hours.value = '00';
      minutes.value = '00';
      seconds.value = '00';
      document.querySelector('.anniversary-name').textContent = '纪念日快乐！🎉';
      return;
    }
    
    // 计算时分秒（调用全局工具函数formatNumber，避免重复代码）
    days.value = formatNumber(Math.floor(diff / (1000 * 60 * 60 * 24)));
    hours.value = formatNumber(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
    minutes.value = formatNumber(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)));
    seconds.value = formatNumber(Math.floor((diff % (1000 * 60)) / 1000));
  };
  
  updateCount();
  countdownTimer = setInterval(updateCount, 1000);
};

// 组件挂载时启动倒计时，卸载时清除（避免内存泄漏）
onMounted(() => {
  startCountdown();
});

onUnmounted(() => {
  if (countdownTimer) clearInterval(countdownTimer);
});

// 向父组件发射事件（跳转纪念日页面）
emit('go-to-anniversary');
</script>

<style scoped>
@import '@/assets/css/index.css';
</style>