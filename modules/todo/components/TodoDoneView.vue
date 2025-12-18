<template>
  <div class="todo-done-page">
    <!-- 顶部导航栏（全局公共组件，适配绿色主题按钮） -->
    <NavBar 
      title="甜蜜成就清单" 
      :showBackBtn="false" <!-- 自定义左侧按钮，关闭默认返回键 -->
      class="custom-header"
    >
      <!-- 左侧：返回待办按钮（绿色主题） -->
      <button slot="left" @click="goBackToTodo" class="back-btn">
        <i class="fas fa-arrow-left"></i> 返回待办
      </button>
      <!-- 右侧：清空全部按钮（危险操作色） -->
      <button slot="right" @click="handleClearAll" class="clear-btn">
        <i class="fas fa-trash-alt"></i> 清空全部
      </button>
    </NavBar>

    <!-- 主内容区 -->
    <main class="container">
      <!-- 成就统计卡片（突出完成感） -->
      <section class="achievement-stats">
        <div class="stat-card">
          <div class="stat-icon">🏆</div>
          <div class="stat-label">已解锁成就</div>
          <div class="stat-value">{{ stats.done }}</div> <!-- 复用stats.done统计 -->
        </div>
        <div class="stat-card">
          <div class="stat-icon">⏰</div>
          <div class="stat-label">最近完成</div>
          <div class="stat-value">{{ latestDoneText }}</div> <!-- 计算属性：最近完成时间 -->
        </div>
      </section>

      <!-- 标签筛选栏（复用模块样式，绿色激活色） -->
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

      <!-- 已完成待办列表 -->
      <section class="done-list-container">
        <div class="done-list">
          <!-- 空状态 -->
          <div class="empty-done" v-if="sortedTodos.length === 0">
            <div class="empty-icon">🏆</div>
            <div class="empty-text" v-if="currentTag === '全部'">还没有完成的事项哦～</div>
            <div class="empty-text" v-else>该分类下暂无完成事项～</div>
            <div class="empty-subtext">快去完成待办，解锁甜蜜成就吧！</div>
          </div>

          <!-- 已完成待办列表：循环渲染TodoDoneItem组件 -->
          <TodoDoneItem 
            v-for="(todo, index) in sortedTodos"
            :key="todo.createTime" <!-- 用创建时间作为唯一key（与原生一致） -->
            :todo="todo"
            :index="index"
            @restore="restoreTodo"
            @delete="deleteDoneTodo"
          />
        </div>
      </section>
    </main>

    <!-- 全局页脚（公共组件，跨模块复用） -->
    <Footer />

    <!-- 提示框（全局公共组件，替代原生showToast） -->
    <Toast :message="toastMessage" :is-show="isShowToast" @close="hideToast" />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router'; // Vue路由跳转（替代原生window.location）
import { ElMessageBox } from 'element-plus'; // 确认弹窗（替代原生confirm）

// 引入公共组件（跨模块复用）
import NavBar from '@/components/common/NavBar.vue';
import Footer from '@/components/common/Footer.vue';
import Toast from '@/components/common/Toast.vue';

// 引入模块专属组件和hooks（复用未完成待办的核心逻辑）
import TodoDoneItem from '../components/TodoDoneItem.vue';
import { useTodoLogic } from '../hooks/useTodoLogic.js';
import '@/modules/todo/components/todo-done.css'; // 引入已完成待办专属样式

// 初始化路由和待办逻辑（isDonePage=true：标记为已完成待办页面）
const router = useRouter();
const {
  initTodos,
  currentTag,
  sortedTodos,
  stats,
  changeTag,
  toggleTodoDone: restoreTodo, // 复用toggleTodoDone：标记为未完成（恢复待办）
  deleteTodo: deleteDoneTodo,  // 复用deleteTodo：删除已完成待办
  formatTodoTime
} = useTodoLogic(true); // 关键参数：true表示已完成待办页面

// 响应式状态：提示框
const toastMessage = ref('');
const isShowToast = ref(false);

// 计算属性：最近完成时间文本（替代原生updateStats中的latestDone逻辑）
const latestDoneText = computed(() => {
  if (stats.done === 0) return '暂无';
  // 从已完成待办中筛选最新的一项
  const latestTodo = [...sortedTodos.value].sort((a, b) => {
    return new Date(b.updateTime || b.createTime) - new Date(a.updateTime || a.createTime);
  })[0];
  return formatTodoTime(latestTodo.updateTime || latestTodo.createTime);
});

// 页面加载时初始化待办数据
onMounted(() => {
  initTodos();
});

// 显示提示框（替代原生showToast）
const showToast = (message, duration = 1500) => {
  toastMessage.value = message;
  isShowToast.value = true;
  setTimeout(() => hideToast(), duration);
};

// 隐藏提示框
const hideToast = () => {
  isShowToast.value = false;
  toastMessage.value = '';
};

// 跳转回未完成待办页面（替代原生goBackToTodo）
const goBackToTodo = () => {
  router.push('/todo/undone'); // 对应未完成待办页面路由
};

// 清空全部已完成待办（替代原生clearAllDone，用Element Plus确认弹窗）
const handleClearAll = () => {
  if (stats.done === 0) {
    showToast('暂无已完成事项可清空～');
    return;
  }

  // 确认弹窗（替代原生confirm，UI更统一）
  ElMessageBox.confirm(
    '确定要清空所有已完成事项吗？',
    '温馨提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    const todos = JSON.parse(localStorage.getItem('coupleTodos') || '[]');
    const undoneTodos = todos.filter(todo => !todo.done); // 保留未完成待办
    localStorage.setItem('coupleTodos', JSON.stringify(undoneTodos));
    initTodos(); // 重新初始化数据
    showToast('已清空全部已完成事项～');
  }).catch(() => {
    // 取消清空，不做操作
  });
};
</script>

<style scoped>
/* 自定义顶部导航栏布局（适配左右按钮） */
.custom-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

/* 覆盖NavBar组件的slot样式，确保按钮布局一致 */
::v-deep(.nav-bar-left), ::v-deep(.nav-bar-right) {
  display: flex;
  align-items: center;
}
</style>