import { ref, onMounted, onUnmounted } from 'vue';

// 甜蜜文案池（原sweetQuotes）
const sweetQuotes = [
  "每一个纪念日，都是我们爱情的见证 💓",
  "时间不语，却回答了所有问题 ✨",
  "愿我们岁岁年年，平安喜乐 💕",
  "从心动到白首，是我们的约定 💍",
  "纪念我们走过的每一个春夏秋冬 🍂",
  "爱不是一时兴起，而是细水长流 💧",
  "往后余生，皆是你 🏠"
];

export function useSweetQuote() {
  const currentQuote = ref(sweetQuotes[0]); // 当前显示的文案
  let quoteTimer = null; // 定时器
  
  // 初始化文案切换（替代原生initSweetQuote）
  const initSweetQuote = () => {
    let currentIndex = 0;
    quoteTimer = setInterval(() => {
      currentIndex = (currentIndex + 1) % sweetQuotes.length;
      currentQuote.value = sweetQuotes[currentIndex];
    }, 6000); // 6秒切换一次
  };
  
  // 组件挂载时启动定时器，卸载时清除
  onMounted(() => {
    initSweetQuote();
  });
  
  onUnmounted(() => {
    if (quoteTimer) {
      clearInterval(quoteTimer);
    }
  });
  
  return {
    currentQuote
  };
}