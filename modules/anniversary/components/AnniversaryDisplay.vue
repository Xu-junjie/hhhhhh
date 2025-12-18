<template>
  <div class="display-card">
    <h2 class="card-title">
      <i class="fas fa-star text-pink"></i> 我的纪念日
    </h2>
    <div class="display-content">
      <div class="info-item">
        <span class="info-label">名称：</span>
        <span class="info-value">{{ currentAnniversary.name || '暂无纪念日' }}</span>
      </div>
      <div class="info-item">
        <span class="info-label">类型：</span>
        <span class="info-value">{{ currentAnniversary.type || '--' }}</span>
      </div>
      <div class="info-item">
        <span class="info-label">日期：</span>
        <span class="info-value">{{ currentAnniversary.date ? formatDate(currentAnniversary.date) : '请设置日期' }}</span>
      </div>
      <div class="countdown-box">
        <span class="countdown-label">距离下次纪念日：</span>
        <span class="countdown-value">{{ countdownText }}</span>
      </div>
    </div>
    <div class="decor-element"></div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';
import './anniversary-styles.css';

// 接收父组件传递的属性
const props = defineProps({
  currentAnniversary: {
    type: Object,
    required: true,
    default: () => {}
  },
  countdownText: {
    type: String,
    required: true,
    default: '请设置纪念日'
  },
  formatDate: {
    type: Function,
    required: true
  }
});
</script>