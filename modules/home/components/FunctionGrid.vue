<template>
  <div class="function-grid">
    <!-- 纪念日 -->
    <div class="function-card" @click="$emit('grid-click', 'anniversary')">
      <<i class="card-icon fa fa-calendar"></</i>
      <p class="card-text">纪念日</p>
      <p class="card-desc">记录重要时刻</p>
    </div>
    <!-- 甜蜜瞬间 -->
    <div class="function-card" @click="$emit('grid-click', 'moment')">
      <<i class="card-icon fa fa-picture-o"></</i>
      <p class="card-text">甜蜜瞬间</p>
      <p class="card-desc">上传美好回忆</p>
    </div>
    <!-- 待办清单 -->
    <div class="function-card" @click="$emit('grid-click', 'todo')">
      <<i class="card-icon fa fa-list"></</i>
      <p class="card-text">待办清单</p>
      <p class="card-desc">一起完成目标</p>
    </div>
    <!-- 已完成待办 -->
    <div class="function-card" @click="$emit('grid-click', 'todoDone')">
      <<i class="card-icon fa fa-check-square-o"></</i>
      <p class="card-text">已完成</p>
      <p class="card-desc">回顾成长足迹</p>
    </div>
    <!-- 愿望清单 -->
    <div class="function-card" @click="$emit('grid-click', 'wishList')">
      <<i class="card-icon fa fa-star-o"></</i>
      <p class="card-text">愿望清单</p>
      <p class="card-desc">实现彼此梦想</p>
    </div>
    <!-- 情侣资料 -->
    <div class="function-card" @click="$emit('grid-click', 'profile')">
      <<i class="card-icon fa fa-user-o"></</i>
      <p class="card-text">情侣资料</p>
      <p class="card-desc">编辑我们的信息</p>
    </div>
  </div>
</template>

<script setup>
import { emit } from 'vue';
</script>

<style scoped>
@import '@/assets/css/index.css';
</style>