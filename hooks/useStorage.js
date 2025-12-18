// 全局hooks：封装localStorage操作（登录、首页等模块复用）
export function useStorage() {
  // 设置存储（支持对象JSON.stringify）
  const setStorage = (key, value) => {
    const storedValue = typeof value === 'object' ? JSON.stringify(value) : value;
    localStorage.setItem(key, storedValue);
  };
  
  // 获取存储（支持对象JSON.parse）
  const getStorage = (key) => {
    const value = localStorage.getItem(key);
    try {
      return JSON.parse(value); // 尝试解析为对象
    } catch (e) {
      return value; // 非对象直接返回
    }
  };
  
  // 删除存储
  const removeStorage = (key) => {
    localStorage.removeItem(key);
  };
  
  // 清空所有存储（谨慎使用）
  const clearStorage = () => {
    localStorage.clear();
  };
  
  return {
    setStorage,
    getStorage,
    removeStorage,
    clearStorage
  };
}