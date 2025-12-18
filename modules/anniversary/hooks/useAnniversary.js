import { ref, watch } from 'vue';
import { anniversaryApi } from '../api/anniversaryApi';
import { useStorage } from '@/hooks/useStorage.js';
import { useToast } from '@/hooks/useToast.js'; // 全局提示hooks（替代原生showToast）
import { formatDate } from '@/utils/dateUtil.js'; // 全局日期工具（替代原生util.formatDate）
import { formatNumber } from '@/utils/formatUtil.js'; // 全局格式工具（替代原生util.formatNumber）

export function useAnniversary() {
  const { getStorage, setStorage, removeStorage } = useStorage();
  const { showToast } = useToast();
  
  // 状态管理（替代原生DOM元素存储数据）
  const anniversaryList = ref([]); // 纪念日列表
  const currentAnniversary = ref({}); // 当前选中的纪念日
  const isLoading = ref(false); // 加载状态
  const countdownText = ref('请设置纪念日'); // 倒计时文本
  
  // 加载纪念日列表
  const loadAnniversaryList = async () => {
    isLoading.value = true;
    try {
      const list = await anniversaryApi.fetchAnniversaryList();
      anniversaryList.value = list;
      // 默认选中第一个
      if (list.length > 0) {
        selectAnniversary(list[0]);
      } else {
        currentAnniversary.value = {};
        countdownText.value = '请设置纪念日';
      }
    } catch (error) {
      console.error("加载纪念日失败：", error);
      showToast('加载失败，请重试～');
      countdownText.value = '加载失败';
    } finally {
      isLoading.value = false;
    }
  };
  
  // 选择纪念日（替代原生selectAnniversary）
  const selectAnniversary = (anni) => {
    currentAnniversary.value = anni;
    setStorage('currentAnniversaryId', anni.id || '');
    // 更新倒计时
    if (anni.date) {
      updateCountdown(anni.date);
    } else {
      countdownText.value = '请设置纪念日';
    }
  };
  
  // 保存纪念日（新增/修改，替代原生saveAnniversary）
  const saveAnniversary = async (formData) => {
    const { name, date, type } = formData;
    if (!name) {
      showToast('请输入纪念日名称～');
      return;
    }
    if (!date) {
      showToast('请选择纪念日日期～');
      return;
    }
    
    const currentAnniId = getStorage('currentAnniversaryId') || '';
    const newAnni = {
      id: currentAnniId ? Number(currentAnniId) : null,
      name,
      date,
      type
    };
    
    try {
      if (newAnni.id) {
        await anniversaryApi.updateAnniversary(newAnni);
        showToast('纪念日修改成功！💓');
      } else {
        await anniversaryApi.addAnniversary(newAnni);
        showToast('纪念日保存成功！💓');
      }
      await loadAnniversaryList(); // 刷新列表
    } catch (error) {
      console.error("保存纪念日异常：", error);
      showToast('保存失败：' + (error.message || '未知错误'));
    }
  };
  
  // 删除纪念日（替代原生deleteAnniversary）
  const deleteAnniversary = async () => {
    const currentAnniId = getStorage('currentAnniversaryId') || '';
    if (!currentAnniId) {
      showToast('请先选择要删除的纪念日～');
      return;
    }
    
    if (!confirm('确定要删除这个纪念日吗？删除后不可恢复哦～')) return;
    
    try {
      await anniversaryApi.deleteAnniversary(Number(currentAnniId));
      showToast('纪念日已删除～');
      await loadAnniversaryList(); // 刷新列表
      clearForm(); // 清空表单
    } catch (error) {
      console.error("删除纪念日异常：", error);
      showToast('删除失败：' + (error.message || '未知错误'));
    }
  };
  
  // 清空表单（替代原生clearForm）
  const clearForm = () => {
    currentAnniversary.value = {
      name: '',
      date: '',
      type: '纪念日'
    };
    removeStorage('currentAnniversaryId');
    countdownText.value = '请设置纪念日';
  };
  
  // 更新倒计时（替代原生updateCountdown）
  const updateCountdown = (targetDate) => {
    // 清除之前的定时器（避免多个倒计时冲突）
    if (window.anniCountdownTimer) {
      clearInterval(window.anniCountdownTimer);
    }
    
    const update = () => {
      const now = new Date();
      const target = new Date(targetDate);
      const diff = target - now;

      if (diff <= 0) {
        countdownText.value = '纪念日快乐！🎉';
        clearInterval(window.anniCountdownTimer);
        return;
      }
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      countdownText.value = `${days}天${formatNumber(hours)}小时${formatNumber(minutes)}分钟${formatNumber(seconds)}秒`;
    };
    
    update();
    window.anniCountdownTimer = setInterval(update, 1000);
  };
  
  // 组件卸载时清除定时器（避免内存泄漏）
  const clearCountdownTimer = () => {
    if (window.anniCountdownTimer) {
      clearInterval(window.anniCountdownTimer);
    }
  };
  
  return {
    anniversaryList,
    currentAnniversary,
    isLoading,
    countdownText,
    loadAnniversaryList,
    selectAnniversary,
    saveAnniversary,
    deleteAnniversary,
    clearForm,
    clearCountdownTimer,
    formatDate // 暴露日期格式化方法供组件使用
  };
}