<template>
  <div class="couple-avatar">
    <div class="avatar-container" @click="handleAvatarClick">
      <img 
        src="@/assets/images/avatar/couple1.png" 
        alt="情侣头像1" 
        class="couple-img"
      >
      <div class="avatar-mask">点击更换头像</div>
    </div>
    <p class="anniversary-days" v-if="togetherDays">已携手 {{ togetherDays }} 天</p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useHomeData } from '../hooks/useHomeData.js';

const router = useRouter();
const { homeStats } = useHomeData();
const togetherDays = ref(homeStats.togetherDays || 0);

// 点击头像跳转资料页
const handleAvatarClick = () => {
  router.push('/profile');
};
</script>

<style scoped>
/* 复用原index.css的couple-avatar样式，无需重复编写 */
@import '@/assets/css/index.css';
</style>