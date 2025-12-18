import { defineStore } from 'pinia';
import { storage } from '../../utils/storage';

// 定义并导出业务数据存储（纪念日、愿望、待办等）
export const useDataStore = defineStore('data', {
  state: () => ({
    anniversaries: [], // 纪念日列表
    wishes: [], // 愿望清单
    todos: [], // 待办清单
    doneTodos: [], // 已完成清单
    moments: [] // 甜蜜瞬间（照片）
  }),
  actions: {
    // 初始化：从本地存储读取数据
    init() {
      this.anniversaries = storage.get('anniversaries') || [];
      this.wishes = storage.get('wishes') || [];
      this.todos = storage.get('todos') || [];
      this.doneTodos = storage.get('doneTodos') || [];
      this.moments = storage.get('moments') || [];
    },
    // 新增纪念日
    addAnniversary(anniversary) {
      this.anniversaries.push(anniversary);
      storage.set('anniversaries', this.anniversaries);
    },
    // 新增愿望
    addWish(wish) {
      this.wishes.push(wish);
      storage.set('wishes', this.wishes);
    },
    // 新增待办
    addTodo(todo) {
      this.todos.push(todo);
      storage.set('todos', this.todos);
    },
    // 待办完成（移到已完成列表）
    finishTodo(index) {
      const todo = this.todos.splice(index, 1)[0];
      this.doneTodos.push(todo);
      storage.set('todos', this.todos);
      storage.set('doneTodos', this.doneTodos);
    },
    // 新增甜蜜瞬间（照片）
    addMoment(moment) {
      this.moments.push(moment);
      storage.set('moments', this.moments);
    }
  },
  getters: {
    // 统计各模块数量（供首页数据概览使用）
    photoCount: (state) => state.moments.length,
    doneCount: (state) => state.doneTodos.length,
    wishCount: (state) => state.wishes.length,
    anniversaryCount: (state) => state.anniversaries.length
  }
});