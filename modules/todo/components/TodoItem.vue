<template>
  <!-- 单个待办项（替代原生JS拼接HTML） -->
  <div class="todo-item" :class="{ top: todo.top }">
    <div 
      class="todo-checkbox" 
      :class="{ checked: todo.done }"
      @click="handleToggleDone"
    ></div>
    <div class="todo-content">
      <div class="todo-title">
        {{ todo.content }}
        <span class="todo-tag">{{ todo.tag }}</span>
      </div>
      <div class="todo-time">{{ formatTime(todo.createTime) }}</div>
    </div>
    <div class="todo-actions">
      <button class="action-btn top-btn" @click="handleToggleTop">
        {{ todo.top ? '🔝' : '⬆️' }}
      </button>
      <button class="action-btn edit-btn" @click="handleEdit">✏️</button>
      <button class="action-btn delete-btn" @click="handleDelete">🗑️</button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';
import { formatTime } from '@/utils/dateUtil.js'; // 全局工具函数：日期格式化
import '@/modules/todo/components/todo-common.css';

// 接收父组件传递的单个待办数据
const props = defineProps({
  todo: {
    type: Object,
    required: true,
    default: () => ({
      content: '',
      tag: '约会',
      done: false,
      top: false,
      createTime: new Date().toISOString()
    })
  },
  index: {
    type: Number,
    required: true
  }
});

// 向父组件发射事件：切换完成状态、切换置顶、编辑、删除
const emit = defineEmits(['toggle-done', 'toggle-top', 'edit', 'delete']);

// 切换完成状态
const handleToggleDone = () => {
  emit('toggle-done', props.index);
};

// 切换置顶
const handleToggleTop = () => {
  emit('toggle-top', props.index);
};

// 编辑待办
const handleEdit = () => {
  emit('edit', props.index);
};

// 删除待办
const handleDelete = () => {
  emit('delete', props.index);
};
</script>

<style scoped>
/* 继承todo-common.css的样式，无需重复编写 */
</style>