import { defineStore } from 'pinia';
import { storage } from '../../utils/storage';

// 定义并导出用户状态存储
export const useUserStore = defineStore('user', {
  state: () => ({
    // 情侣信息（默认值可自定义）
    coupleInfo: {
      username: '',
      userId: '',
      loginTime: 0,
      loveDate: '2023-01-01' // 初始相恋日期（后续可在资料页修改）
    },
    isLoggedIn: false // 登录状态
  }),
  actions: {
    // 登录：更新状态并存储到本地
    login() {
      this.isLoggedIn = true;
      storage.set('isCoupleLoggedIn', true);
    },
    // 退出登录：重置状态并清除本地存储
    logout() {
      this.isLoggedIn = false;
      this.coupleInfo = { username: '', userId: '', loginTime: 0, loveDate: '2023-01-01' };
      storage.remove('isCoupleLoggedIn');
      storage.remove('coupleInfo');
    },
    // 保存情侣信息
    saveCoupleInfo(info) {
      this.coupleInfo = { ...this.coupleInfo, ...info };
      storage.set('coupleInfo', this.coupleInfo);
    },
    // 初始化：从本地存储读取状态
    init() {
      const isLoggedIn = storage.get('isCoupleLoggedIn');
      const coupleInfo = storage.get('coupleInfo');
      if (isLoggedIn) {
        this.isLoggedIn = isLoggedIn;
        this.coupleInfo = coupleInfo || this.coupleInfo;
      }
    }
  }
});