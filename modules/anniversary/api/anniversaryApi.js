import request from '@/api/request.js'; // 全局请求封装（替代原生util.request）
import { useStorage } from '@/hooks/useStorage.js'; // 全局存储hooks（替代原生util.storage）

const { getStorage, setStorage, removeStorage } = useStorage();
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL; // 从环境变量读取（避免硬编码）

// 登录校验（替代原util.getLoginInfo）
const getLoginInfo = () => {
  const isLoggedIn = getStorage('isCoupleLoggedIn') === 'true';
  const userInfo = getStorage('coupleUserInfo') || {};
  const userId = userInfo.userId || '';
  
  if (!isLoggedIn) {
    return null;
  }
  
  return { userId: userId || 'default_couple_user' };
};

// 纪念日API集合
export const anniversaryApi = {
  // 获取纪念日列表
  async fetchAnniversaryList() {
    const loginInfo = getLoginInfo();
    if (!loginInfo) throw new Error('未登录或用户信息缺失');
    
    try {
      const result = await request({
        url: '/anniversary/list',
        method: 'GET',
        params: { userId: loginInfo.userId } // 适配全局request的params参数
      });
      
      if (Array.isArray(result)) {
        setStorage('anniversaryList', result);
        return result;
      } else {
        throw new Error('获取纪念日列表失败');
      }
    } catch (error) {
      console.error('后端接口请求失败:', error);
      // 本地缓存降级（兼容无网络场景）
      const localList = getStorage('anniversaryList') || [];
      return localList;
    }
  },
  
  // 新增纪念日
  async addAnniversary(anniData) {
    const loginInfo = getLoginInfo();
    if (!loginInfo) throw new Error('未登录或用户信息缺失');
    
    const requestData = {
      name: anniData.name,
      date: anniData.date,
      type: anniData.type || '纪念日',
      userId: loginInfo.userId
    };
    
    try {
      const result = await request({
        url: '/anniversary/add',
        method: 'POST',
        data: requestData
      });
      
      if (result.success) {
        await this.fetchAnniversaryList(); // 新增后刷新列表
        return result;
      } else {
        throw new Error(result.msg || '新增纪念日失败');
      }
    } catch (error) {
      console.error('新增纪念日接口失败:', error);
      throw error;
    }
  },
  
  // 修改纪念日
  async updateAnniversary(anniData) {
    const loginInfo = getLoginInfo();
    if (!loginInfo) throw new Error('未登录或用户信息缺失');
    if (!anniData.id) throw new Error('纪念日ID不能为空');
    
    const requestData = {
      id: anniData.id,
      name: anniData.name,
      date: anniData.date,
      type: anniData.type || '纪念日',
      userId: loginInfo.userId
    };
    
    try {
      const result = await request({
        url: '/anniversary/update',
        method: 'PUT',
        data: requestData
      });
      
      if (result.success) {
        await this.fetchAnniversaryList(); // 修改后刷新列表
        return result;
      } else {
        throw new Error(result.msg || '修改纪念日失败');
      }
    } catch (error) {
      console.error('修改纪念日接口失败:', error);
      throw error;
    }
  },
  
  // 删除纪念日
  async deleteAnniversary(anniId) {
    const loginInfo = getLoginInfo();
    if (!loginInfo) throw new Error('未登录或用户信息缺失');
    if (!anniId) throw new Error('纪念日ID不能为空');
    
    try {
      const result = await request({
        url: `/anniversary/delete/${anniId}`,
        method: 'DELETE'
      });
      
      if (result.success) {
        await this.fetchAnniversaryList(); // 删除后刷新列表
        return result;
      } else {
        throw new Error(result.msg || '删除纪念日失败');
      }
    } catch (error) {
      console.error('删除纪念日接口失败:', error);
      throw error;
    }
  },
  
  // 获取默认纪念日（列表第一个）
  getDefaultAnniversary() {
    const list = getStorage('anniversaryList') || [];
    return list.length > 0 ? list[0] : {};
  }
};