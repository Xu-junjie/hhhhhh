<template>
  <!-- 唯一的模板根标签：只保留路由出口，所有页面通过路由渲染 -->
  <router-view />
</template>

<script setup>
// 唯一的脚本标签：根组件无需额外逻辑，仅作为路由容器
</script>

<style>
/* 全局样式（合并之前的全局样式，去掉 scoped，作用于整个项目） */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #fdf2f8; /* 情侣主题浅粉色背景 */
}
/* 通用样式类（可在所有页面直接使用） */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}
.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s ease;
}
.btn-pink {
  background-color: #ff6b8b;
  color: white;
}
.btn-pink:hover {
  background-color: #ff476f;
}
</style>