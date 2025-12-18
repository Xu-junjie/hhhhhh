import { ref, computed, watch } from 'vue';
import { useStorage } from '@/hooks/useStorage.js'; // 全局存储hooks
import { formatTime } from '@/utils/dateUtil.js'; // 全局日期工具

// 待办本地存储key（与原生一致，确保数据兼容）
const TODO_STORAGE_KEY = 'coupleTodos';

export function useTodoLogic(isDonePage = false) {
  // 全局存储工具（替代原生webUtil.storage）
  const { getStorage, setStorage } = useStorage();
  
  // 响应式状态：所有待办数据、当前选中标签、编辑索引
  const todos = ref([]);
  const currentTag = ref('全部');
  const editIndex = ref(-1);
  const isShowEditModal = ref(false);
  const editTodo = ref({ content: '', tag: '约会' });

  // 初始化：加载本地存储的待办数据
  const initTodos = () => {
    const storedTodos = getStorage(TODO_STORAGE_KEY) || [];
    todos.value = storedTodos;
  };

  // 筛选待办：未完成页面只显示未完成，已完成页面只显示已完成；按标签筛选
  const filteredTodos = computed(() => {
    return todos.value.filter(todo => {
      // 页面筛选：未完成页面（!todo.done）、已完成页面（todo.done）
      const doneFilter = isDonePage ? todo.done : !todo.done;
      // 标签筛选：全部标签显示所有，否则按标签匹配
      const tagFilter = currentTag.value === '全部' ? true : todo.tag === currentTag.value;
      return doneFilter && tagFilter;
    });
  });

  // 排序：置顶优先，再按创建时间倒序
  const sortedTodos = computed(() => {
    return [...filteredTodos.value].sort((a, b) => {
      if (a.top !== b.top) return b.top - a.top;
      return new Date(b.createTime) - new Date(a.createTime);
    });
  });

  // 统计数据：总待办、已完成、未完成（与原生stats-card对应）
  const stats = computed(() => {
    const total = todos.value.length;
    const done = todos.value.filter(t => t.done).length;
    const undone = total - done;
    return { total, done, undone };
  });

  // 切换标签
  const changeTag = (tag) => {
    currentTag.value = tag;
  };

  // 添加待办
  const addTodo = (content, tag) => {
    if (!content.trim()) return false; // 内容为空返回失败
    
    const newTodo = {
      content: content.trim(),
      tag,
      done: false,
      top: false,
      createTime: new Date().toISOString()
    };
    
    todos.value.push(newTodo);
    setStorage(TODO_STORAGE_KEY, todos.value); // 同步到本地存储
    return true;
  };

  // 切换待办完成状态
  const toggleTodoDone = (index) => {
    const targetTodo = sortedTodos.value[index];
    const todoIndex = todos.value.findIndex(t => t.createTime === targetTodo.createTime);
    if (todoIndex === -1) return;
    
    todos.value[todoIndex].done = !todos.value[todoIndex].done;
    setStorage(TODO_STORAGE_KEY, todos.value);
  };

  // 切换待办置顶
  const toggleTodoTop = (index) => {
    const targetTodo = sortedTodos.value[index];
    const todoIndex = todos.value.findIndex(t => t.createTime === targetTodo.createTime);
    if (todoIndex === -1) return;
    
    todos.value[todoIndex].top = !todos.value[todoIndex].top;
    setStorage(TODO_STORAGE_KEY, todos.value);
  };

  // 打开编辑弹窗
  const openEditModal = (index) => {
    const targetTodo = sortedTodos.value[index];
    const todoIndex = todos.value.findIndex(t => t.createTime === targetTodo.createTime);
    if (todoIndex === -1) return;
    
    editIndex.value = todoIndex;
    editTodo.value = { ...todos.value[todoIndex] }; // 深拷贝，避免直接修改原数据
    isShowEditModal.value = true;
  };

  // 保存编辑
  const saveEdit = (editedTodo) => {
    if (editIndex.value === -1) return false;
    if (!editedTodo.content.trim()) return false;
    
    todos.value[editIndex.value] = {
      ...todos.value[editIndex.value],
      ...editedTodo
    };
    setStorage(TODO_STORAGE_KEY, todos.value);
    editIndex.value = -1;
    isShowEditModal.value = false;
    return true;
  };

  // 关闭编辑弹窗
  const closeEditModal = () => {
    isShowEditModal.value = false;
    editIndex.value = -1;
  };

  // 删除待办
  const deleteTodo = (index) => {
    const targetTodo = sortedTodos.value[index];
    const todoIndex = todos.value.findIndex(t => t.createTime === targetTodo.createTime);
    if (todoIndex === -1) return;
    
    todos.value.splice(todoIndex, 1);
    setStorage(TODO_STORAGE_KEY, todos.value);
  };

  // 格式化时间（对外暴露，供组件使用）
  const formatTodoTime = (timeStr) => {
    return formatTime(timeStr, 'MM月dd日 HH:mm'); // 调用全局工具函数，格式统一
  };

  return {
    todos,
    currentTag,
    sortedTodos,
    stats,
    isShowEditModal,
    editTodo,
    initTodos,
    changeTag,
    addTodo,
    toggleTodoDone,
    toggleTodoTop,
    openEditModal,
    saveEdit,
    closeEditModal,
    deleteTodo,
    formatTodoTime
  };
}