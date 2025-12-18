<template>
  <!-- 已完成待办项（与TodoItem区分：绿色主题+完成时间展示） -->
  <div class="done-item">
    <div class="done-checkbox"></div>
    <div class="done-content">
      <div class="done-title">
        {{ todo.content }}
        <span class="done-tag">{{ todo.tag }}</span>
      </div>
      <div class="done-time">
        <span>创建：{{ formatTime(todo.createTime) }}</span>
        <span>完成：{{ formatTime(todo.updateTime || todo.createTime) }}</span>
      </div>
    </div>
    <div class="done-actions">
      <button class="action-btn restore-btn" @click="handleRestore">↩️</button>
      <button class="action-btn delete-btn" @click="handleDelete">🗑️</button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';
import { formatTime } from '@/utils/dateUtil.js'; // 全局日期工具
import '@/modules/todo/components/todo-done.css';

// 接收父组件传递的单个已完成待办数据
const props = defineProps({
  todo: {
    type: Object,
    required: true,
    default: () => ({
      content: '',
      tag: '约会',
      done: true,
      createTime: new Date().toISOString(),
      updateTime: new Date().toISOString()
    })
  },
  index: {
    type: Number,
    required: true
  }
});

// 向父组件发射事件：恢复待办、删除待办
const emit = defineEmits(['restore', 'delete']);

// 恢复待办（标记为未完成）
const handleRestore = () => {
  emit('restore', props.index);
};

// 删除已完成待办
const handleDelete = () => {
  emit('delete', props.index);
};
</script>

<style scoped>
/* 继承todo-done.css的样式，无需重复编写 */
</style>