<template>
  <div class="todo-page">
    <!-- 顶部导航栏（全局公共组件，跨模块复用） -->
    <NavBar 
      title="情侣待办清单" 
      :showBackBtn="true" 
      @back="goBackToHome"
    />

    <!-- 主内容区 -->
    <main class="container">
      <!-- 统计卡片（数据概览） -->
      <section class="stats-card">
        <div class="stats-item">
          <div class="stats-label">总待办</div>
          <div class="stats-value">{{ stats.total }}</div>
        </div>
        <div class="stats-item">
          <div class="stats-label">已完成</div>
          <div class="stats-value">{{ stats.done }}</div>
        </div>
        <div class="stats-item">
          <div class="stats-label">未完成</div>
          <div class="stats-value">{{ stats.undone }}</div>
        </div>
      </section>

      <!-- 顶部操作栏（返回首页+已完成按钮） -->
      <div class="header-actions" style="display: flex; justify-content: flex-end; gap: 12px; margin-bottom: -20px;">
        <button @click="goToDonePage" class="done-btn">
          <i class="fas fa-check-circle"></i> 已完成
        </button>
      </div>

      <!-- 添加待办表单 -->
      <section class="add-todo-form">
        <div class="form-row">
          <input 
            type="text" 
            v-model.trim="newTodoContent"
            class="todo-input" 
            placeholder="输入和宝贝要一起完成的小事～"
          >
          <select v-model="newTodoTag" class="todo-select">
            <option value="约会">约会</option>
            <option value="旅行">旅行</option>
            <option value="日常">日常</option>
            <option value="礼物">礼物</option>
            <option value="其他">其他</option>
          </select>
          <button @click="handleAddTodo" class="add-btn">
            <i class="fas fa-plus"></i> 添加
          </button>
        </div>
      </section>

      <!-- 标签筛选栏 -->
      <section class="tag-container">
        <div class="tag-scroll">
          <div 
            class="tag-item" 
            :class="{ active: currentTag === '全部' }"
            @click="changeTag('全部')"
          >
            <i class="fas fa-th"></i> 全部
          </div>
          <div 
            class="tag-item" 
            :class="{ active: currentTag === '约会' }"
            @click="changeTag('约会')"
          >
            <i class="fas fa-heart"></i> 约会
          </div>
          <div 
            class="tag-item" 
            :class="{ active: currentTag === '旅行' }"
            @click="changeTag('旅行')"
          >
            <i class="fas fa-plane"></i> 旅行
          </div>
          <div 
            class="tag-item" 
            :class="{ active: currentTag === '日常' }"
            @click="changeTag('日常')"
          >
            <i class="fas fa-coffee"></i> 日常
          </div>
          <div 
            class="tag-item" 
            :class="{ active: currentTag === '礼物' }"
            @click="changeTag('礼物')"
          >
            <i class="fas fa-gift"></i> 礼物
          </div>
          <div 
            class="tag-item" 
            :class="{ active: currentTag === '其他' }"
            @click="changeTag('其他')"
          >
            <i class="fas fa-star"></i> 其他
          </div>
        </div>
      </section>

      <!-- 待办列表 -->
      <section class="todo-list-container">
        <div class="todo-list">
          <!-- 空状态 -->
          <div class="empty-todo" v-if="sortedTodos.length === 0">
            <div class="empty-icon">📝</div>
            <div class="empty-text" v-if="currentTag === '全部'">还没有待办事项哦～</div>
            <div class="empty-text" v-else>该分类下暂无待办～</div>
            <div class="empty-subtext">添加和宝贝要一起完成的小事吧！</div>
          </div>

          <!-- 待办列表：循环渲染TodoItem组件 -->
          <TodoItem 
            v-for="(todo, index) in sortedTodos"
            :key="todo.createTime" <!-- 用创建时间作为唯一key（原生逻辑一致） -->
            :todo="todo"
            :index="index"
            @toggle-done="toggleTodoDone"
            @toggle-top="toggleTodoTop"
            @edit="openEditModal"
            @delete="deleteTodo"
          />
        </div>
      </section>
    </main>

    <!-- 全局页脚（公共组件，跨模块复用） -->
    <Footer />

    <!-- 编辑待办弹窗（模块专属组件） -->
    <TodoEditModal 
      :is-show="isShowEditModal"
      :edit-todo="editTodo"
      @close="closeEditModal"
      @save="saveEdit"
      @show-toast="showToast"
    />

    <!-- 提示框（全局公共组件，替代原生showToast） -->
    <Toast :message="toastMessage" :is-show="isShowToast" @close="hideToast" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router'; // Vue路由跳转（替代原生window.location）

// 引入公共组件（跨模块复用）
import NavBar from '@/components/common/NavBar.vue';
import Footer from '@/components/common/Footer.vue';
import Toast from '@/components/common/Toast.vue'; // 全局提示框组件

// 引入模块专属组件和hooks
import TodoItem from '../components/TodoItem.vue';
import TodoEditModal from '../components/TodoEditModal.vue';
import { useTodoLogic } from '../hooks/useTodoLogic.js';
import '@/modules/todo/components/todo-common.css'; // 引入模块样式

// 初始化路由和待办逻辑（isDonePage=false：未完成待办页面）
const router = useRouter();
const {
  initTodos,
  currentTag,
  sortedTodos,
  stats,
  isShowEditModal,
  editTodo,
  changeTag,
  addTodo,
  toggleTodoDone,
  toggleTodoTop,
  openEditModal,
  saveEdit,
  closeEditModal,
  deleteTodo,
  formatTodoTime
} = useTodoLogic(false);

// 响应式状态：新增待办表单、提示框
const newTodoContent = ref('');
const newTodoTag = ref('约会');
const toastMessage = ref('');
const isShowToast = ref(false);

// 页面加载时初始化待办数据（替代原生DOMContentLoaded）
onMounted(() => {
  initTodos();
});

// 添加待办（替代原生addTodo函数）
const handleAddTodo = () => {
  const success = addTodo(newTodoContent.value, newTodoTag.value);
  if (success) {
    newTodoContent.value = ''; // 清空输入框
    showToast('待办添加成功！');
  } else {
    showToast('请输入待办内容～');
  }
};

// 保存编辑（替代原生saveEdit函数）
const handleSaveEdit = (editedTodo) => {
  const success = saveEdit(editedTodo);
  if (success) {
    showToast('待办编辑成功！');
  } else {
    showToast('请输入待办内容～');
  }
};

// 显示提示框（替代原生showToast函数）
const showToast = (message, duration = 1500) => {
  toastMessage.value = message;
  isShowToast.value = true;
  setTimeout(() => {
    hideToast();
  }, duration);
};

// 隐藏提示框
const hideToast = () => {
  isShowToast.value = false;
  toastMessage.value = '';
};

// 跳转已完成待办页面（替代原生goToDonePage）
const goToDonePage = () => {
  router.push('/todo/done');
};

// 返回首页（替代原生goBackToHome）
const goBackToHome = () => {
  router.push('/home');
};
</script>

<style scoped>
/* 页面容器样式，补充模块样式未覆盖的部分 */
.todo-page {
  background-color: #fef7fb; /* 与原生body背景一致，贴合待办场景 */
  min-height: 100vh;
  padding-bottom: 60px; /* 为页脚预留空间 */
}

/* 顶部操作栏样式（复用原生done-btn样式） */
.done-btn {
  background-color: var(--green);
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 24px;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.done-btn:hover {
  background-color: #38a169;
  transform: translateY(-2px);
}
</style>