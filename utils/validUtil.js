// 验证日期有效性（YYYY-MM-DD 格式）
export const isValidDate = (dateStr) => {
  const reg = /^\d{4}-\d{2}-\d{2}$/;
  if (!reg.test(dateStr)) return false;
  const date = new Date(dateStr);
  return date instanceof Date && !isNaN(date.getTime());
};

// 验证表单非空
export const isRequired = (value) => {
  return value.trim() !== '';
};