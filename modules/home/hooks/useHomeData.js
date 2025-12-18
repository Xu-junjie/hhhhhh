import { ref } from 'vue';
import DataCenter from '@/utils/DataCenter.js'; // 全局数据中心（原DataCenter.js）

export function useHomeData() {
  // 首页数据状态（替代原全局变量stats/anniversary）
  const homeStats = ref({
    photoCount: 0,
    doneTodoCount: 0,
    wishCount: 0,
    anniversaryCount: 0,
    togetherDays: 0
  });
  
  const anniversary = ref({
    name: '',
    date: ''
  });
  
  // 从DataCenter获取首页数据（替代原DOMContentLoaded中的init）
  const fetchHomeData = async () => {
    await DataCenter.fetchAnniversaryFromBackend(); // 原DataCenter的方法
    const stats = DataCenter.getStats(); // 原updateHomeStats调用的方法
    const anniv = DataCenter.getAnniversary(); // 原initAnniversary调用的方法
    
    // 更新状态
    homeStats.value = {
      photoCount: stats.photoCount || 0,
      doneTodoCount: stats.doneTodoCount || 0,
      wishCount: stats.wishCount || 0,
      anniversaryCount: stats.anniversaryCount || 0,
      togetherDays: stats.togetherDays || 0
    };
    
    anniversary.value = {
      name: anniv.name || '',
      date: anniv.date || ''
    };
    
    // 监听DataCenter数据变化（替代原DataCenter.on事件）
    DataCenter.on('anniversaryChange', () => {
      anniversary.value = DataCenter.getAnniversary();
    });
    
    DataCenter.on('photoChange', () => {
      homeStats.value.photoCount = DataCenter.getStats().photoCount;
    });
    
    DataCenter.on('wishChange', () => {
      homeStats.value.wishCount = DataCenter.getStats().wishCount;
    });
    
    DataCenter.on('todoChange', () => {
      homeStats.value.doneTodoCount = DataCenter.getStats().doneTodoCount;
    });
    
    DataCenter.on('profileChange', () => {
      homeStats.value.togetherDays = DataCenter.getStats().togetherDays;
    });
  };
  
  return {
    homeStats,
    anniversary,
    fetchHomeData
  };
}