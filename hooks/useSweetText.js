import { ref, onMounted, onUnmounted } from 'vue';

// 全局hooks：甜蜜文案切换逻辑（首页、个人资料页等可复用）
export function useSweetText() {
  // 甜蜜文案池（原sweetTexts）
  const sweetTexts = [
    "最好的爱情，是和你一起慢慢变好 💓",
    "和你有关的每一件事，都是我的大事 ✨",
    "往后余生，三餐四季，皆是你 🍚",
    "谢谢你，让平凡的日子变得闪闪发光 ✨",
    "我们的故事，未完待续... 💕",
    "爱不是一时兴起，而是细水长流 💧",
    "有你的地方，就是我的家 🏠",
    "一起解锁更多甜蜜瞬间吧！🎉"
  ];
  
  // 状态管理（文案内容+淡入淡出动画）
  const currentSweetText = ref(sweetTexts[0]);
  const isFading = ref(false);
  let textTimer = null;
  let currentIndex = 0;
  
  // 切换文案（原initSweetText中的setInterval）
  const switchSweetText = () => {
    // 淡入淡出动画
    isFading.value = true;
    
    setTimeout(() => {
      currentIndex = (currentIndex + 1) % sweetTexts.length;
      currentSweetText.value = sweetTexts[currentIndex];
      isFading.value = false;
    }, 800); // 与CSS过渡时间一致
  };
  
  // 组件挂载时启动定时器，卸载时清除
  onMounted(() => {
    textTimer = setInterval(switchSweetText, 5000);
  });
  
  onUnmounted(() => {
    if (textTimer) clearInterval(textTimer);
  });
  
  return {
    currentSweetText,
    isFading
  };
}