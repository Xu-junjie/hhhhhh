<template>
  <div class="list-card">
    <h2 class="card-title">
      <i class="fas fa-list text-pink"></i> 纪念日列表
    </h2>
    <!-- 加载状态 -->
    <div class="loading" v-if="isLoading">
      <i class="fas fa-spinner fa-spin"></i> 加载中...
    </div>
    <!-- 列表容器 -->
    <div class="anniversary-list" v-else>
      <div class="empty-list" v-if="anniversaryList.length === 0">
        <i class="fas fa-calendar-alt"></i>
        <p>暂无纪念日，点击添加按钮创建第一个专属纪念日吧～</p>
      </div>
      <!-- 纪念日列表项 -->
      <div 
        class="anniversary-list-item"
        :class="{ active: currentAnniversary.id === anni.id }"
        v-for="anni in anniversaryList"
        :key="anni.id || anni.name"
        @click="selectAnniversary(anni)"
      >
        <div class="list-item-name">{{ anni.name || '未命名纪念日' }}</div>
        <div class="list-item-date">{{ formatDate(anni.date) }}</div>
        <div class="list-item-tag">{{ anni.type || '纪念日' }}</div>
      </div>
    </div>
    <!-- 新增按钮 -->
    <button @click="clearForm()" class="btn add-btn">
      <i class="fas fa-plus"></i> 新增纪念日
    </button>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';
import './anniversary-styles.css'; // 引入模块专属样式

// 接收父组件传递的属性
const props = defineProps({
  anniversaryList: {
    type: Array,
    required: true,
    default: () => []
  },
  currentAnniversary: {
    type: Object,
    required: true,
    default: () => {}
  },
  isLoading: {
    type: Boolean,
    required: true,
    default: false
  },
  formatDate: {
    type: Function,
    required: true
  }
});

// 向父组件发射事件
const emit = defineEmits(['select-anniversary', 'clear-form']);

const selectAnniversary = (anni) => {
  emit('select-anniversary', anni);
};

const clearForm = () => {
  emit('clear-form');
};
</script>

<style scoped>
/* 加载状态样式补充 */
.loading {
  text-align: center;
  padding: 40px 20px;
  color: var(--pink);
  font-size: 16px;
}
</style>