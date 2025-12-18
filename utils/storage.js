// 本地存储封装（统一管理localStorage，避免重复代码）
export const storage = {
  // 存值（支持对象/数组）
  set(key, value) {
    localStorage.setItem(key, typeof value === 'object' ? JSON.stringify(value) : value);
  },
  // 取值（自动解析JSON）
  get(key) {
    const value = localStorage.getItem(key);
    try {
      return JSON.parse(value);
    } catch (e) {
      return value;
    }
  },
  // 删除值
  remove(key) {
    localStorage.removeItem(key);
  },
  // 清空所有（谨慎使用）
  clear() {
    localStorage.clear();
  }
};