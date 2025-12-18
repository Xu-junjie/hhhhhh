<template>
  <div class="stats-overview">
    <!-- 照片数量 -->
    <div class="stats-item">
      <<i class="fa fa-camera"></</i>
      <p class="stats-label">甜蜜照片</p>
      <p class="stats-value">{{ stats.photoCount || 0 }}</p>
    </div>
    <!-- 已完成待办 -->
    <div class="stats-item">
      <<i class="fa fa-check-circle"></</i>
      <p class="stats-label">已完成待办</p>
      <p class="stats-value">{{ stats.doneTodoCount || 0 }}</p>
    </div>
    <!-- 愿望数量 -->
    <div class="stats-item">
      <<i class="fa fa-star"></</i>
      <p class="stats-label">愿望清单</p>
      <p class="stats-value">{{ stats.wishCount || 0 }}</p>
    </div>
    <!-- 纪念日数量 -->
    <div class="stats-item">
      <<i class="fa fa-calendar"></</i>
      <p class="stats-label">纪念日</p>
      <p class="stats-value">{{ stats.anniversaryCount || 0 }}</p>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

// 接收父组件传递的stats数据（单向数据流）
const props = defineProps({
  stats: {
    type: Object,
    required: true,
    default: () => ({})
  }
});
</script>

<style scoped>
@import '@/assets/css/index.css';
</style>