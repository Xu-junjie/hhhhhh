// 数据中心：管理全局业务数据（原DataCenter逻辑，适配Vue模块化）
class DataCenter {
  constructor() {
    // 初始化数据（原全局数据）
    this.anniversary = { name: '', date: '' };
    this.photos = [];
    this.todos = [];
    this.wishes = [];
    this.profile = { togetherDays: 0 };
    
    // 事件监听队列（原on事件逻辑）
    this.eventListeners = {};
  }
  
  // 从后端拉取纪念日数据（原fetchAnniversaryFromBackend）
  async fetchAnniversaryFromBackend() {
    // 模拟API请求（后续可替换为真实接口，调用@/api/request.js）
    return new Promise(resolve => {
      setTimeout(() => {
        // 模拟后端返回数据（可替换为真实数据）
        this.anniversary = { name: '恋爱一周年', date: '2025-02-14' };
        this.triggerEvent('anniversaryChange'); // 触发数据变化事件
        resolve(this.anniversary);
      }, 500);
    });
  }
  
  // 获取纪念日数据（原getAnniversary）
  getAnniversary() {
    return this.anniversary;
  }
  
  // 获取统计数据（原getStats）
  getStats() {
    return {
      photoCount: this.photos.length,
      doneTodoCount: this.todos.filter(todo => todo.done).length,
      wishCount: this.wishes.length,
      anniversaryCount: this.anniversary.name ? 1 : 0,
      togetherDays: this.profile.togetherDays || 0
    };
  }
  
  // 事件监听（原on方法）
  on(eventName, callback) {
    if (!this.eventListeners[eventName]) {
      this.eventListeners[eventName] = [];
    }
    this.eventListeners[eventName].push(callback);
  }
  
  // 触发事件（原数据变化时调用）
  triggerEvent(eventName) {
    const listeners = this.eventListeners[eventName] || [];
    listeners.forEach(callback => callback());
  }
  
  // 其他方法（如添加照片、更新待办等，后续可补充）
  addPhoto(photo) {
    this.photos.push(photo);
    this.triggerEvent('photoChange');
  }
  
  updateTodo(todoId, done) {
    const todo = this.todos.find(t => t.id === todoId);
    if (todo) {
      todo.done = done;
      this.triggerEvent('todoChange');
    }
  }
}

// 导出单例（全局唯一数据中心，避免多实例数据不一致）
export default new DataCenter();