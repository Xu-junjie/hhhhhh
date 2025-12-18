<template>
  <div class="setting-card">
    <h2 class="card-title">
      <i class="fas fa-calendar-alt text-pink"></i> 设置纪念日
    </h2>
    <div class="form-group">
      <label for="anniversaryName">纪念日名称</label>
      <input 
        type="text" 
        id="anniversaryName" 
        placeholder="例如：相识纪念日、恋爱周年"
        class="form-input"
        v-model.trim="currentAnniversary.name"
      >
    </div>
    <div class="form-group">
      <label for="anniversaryDate">选择日期</label>
      <input 
        type="date" 
        id="anniversaryDate" 
        class="form-input"
        v-model="currentAnniversary.date"
      >
    </div>
    <div class="form-group">
      <label for="anniversaryType">纪念日类型</label>
      <select 
        id="anniversaryType" 
        class="form-input"
        v-model="currentAnniversary.type"
      >
        <option value="纪念日">纪念日</option>
        <option value="生日">生日</option>
        <option value="节日">节日</option>
        <option value="其他">其他</option>
      </select>
    </div>
    <div class="btn-group">
      <button @click="handleSave" class="btn primary-btn">
        <i class="fas fa-save"></i> 保存纪念日
      </button>
      <button @click="handleDelete" class="btn secondary-btn">
        <i class="fas fa-trash"></i> 删除纪念日
      </button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, toRefs } from 'vue';
import './anniversary-styles.css';

// 接收父组件传递的属性
const props = defineProps({
  currentAnniversary: {
    type: Object,
    required: true,
    default: () => ({ name: '', date: '', type: '纪念日' })
  }
});

// 向父组件发射事件
const emit = defineEmits(['save-anniversary', 'delete-anniversary']);

// 解构响应式对象（保持双向绑定）
const { currentAnniversary } = toRefs(props);

// 保存按钮点击
const handleSave = () => {
  emit('save-anniversary', { ...currentAnniversary.value });
};

// 删除按钮点击
const handleDelete = () => {
  emit('delete-anniversary');
};
</script>