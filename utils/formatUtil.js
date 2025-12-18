// 数字补零（小于10的数字前面加0，如 3→03）
export const formatNumber = (num) => {
  return num < 10 ? `0${num}` : num;
};

// 文本截取（超出长度显示省略号）
export const truncateText = (text, length = 10) => {
  if (!text) return '';
  return text.length > length ? `${text.slice(0, length)}...` : text;
};