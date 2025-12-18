<template>
  <!-- 编辑待办弹窗（替代原生modal） -->
  <div class="modal" :class="{ show: isShowModal }">
    <div class="modal-overlay" @click="closeModal"></div>
    <div class="modal-content">
      <div class="modal-header">
        <h3><i class="fas fa-edit text-orange"></i> 编辑待办</h3>
        <button class="close-btn" @click="closeModal">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label for="editContent">待办内容</label>
          <input 
            type="text" 
            id="editContent" 
            class="form-input" 
            v-model.trim="editForm.content"
            placeholder="输入待办内容～"
          >
        </div>
        <div class="form-group">
          <label for="editTag">分类标签</label>
          <select id="editTag" class="form-select" v-model="editForm.tag">
            <option value="约会">约会</option>
            <option value="旅行">旅行</option>
            <option value="日常">日常</option>
            <option value="礼物">礼物</option>
            <option value="其他">其他</option>
          </select>
        </div>
      </div>
      <div class="modal-footer">
        <button @click="closeModal" class="btn cancel-btn">取消</button>
        <button @click="saveEdit" class="btn confirm-btn">保存修改</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits, watch } from 'vue';
import '@/modules/todo/components/todo-common.css'; // 复用模块样式

// 接收父组件传递的参数：是否显示弹窗、待编辑的待办数据
const props = defineProps({
  isShow: {
    type: Boolean,
    default: false
  },
  editTodo: {
    type: Object,
    default: () => ({ content: '', tag: '约会' })
  }
});

// 向父组件发射事件：关闭弹窗、保存编辑
const emit = defineEmits(['close', 'save']);

// 弹窗显示状态（响应式替代原生classList操作）
const isShowModal = ref(props.isShow);
// 编辑表单数据（响应式替代原生DOM获取）
const editForm = ref({ content: '', tag: '约会' });

// 监听props.isShow变化，同步弹窗状态和表单数据
watch(() => props.isShow, (newVal) => {
  isShowModal.value = newVal;
  if (newVal) {
    // 打开弹窗时，初始化表单数据
    editForm.value = { ...props.editTodo };
  }
}, { immediate: true });

// 关闭弹窗
const closeModal = () => {
  emit('close'); // 通知父组件关闭
};

// 保存编辑
const saveEdit = () => {
  if (!editForm.value.content.trim()) {
    emit('show-toast', '请输入待办内容～'); // 通知父组件显示提示
    return;
  }
  emit('save', editForm.value); // 向父组件传递编辑后的数据
  closeModal();
};
</script>

<style scoped>
/* 弹窗样式（复用原生modal样式，无需重复编写） */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 9999;
  display: none;
}

.modal.show {
  display: block;
}

.modal-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(2px);
}

.modal-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: white;
  border-radius: 16px;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  overflow: hidden;
}

.modal-header {
  padding: 20px 25px;
  border-bottom: 1px solid var(--gray-light);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h3 {
  font-size: 18px;
  color: var(--text-dark);
  display: flex;
  align-items: center;
  gap: 10px;
}

.close-btn {
  background: none;
  border: none;
  font-size: 20px;
  color: var(--text-gray);
  cursor: pointer;
  transition: color 0.3s ease;
}

.close-btn:hover {
  color: var(--orange-dark);
}

.modal-body {
  padding: 25px;
}

.form-group {
  margin-bottom: 25px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: var(--text-gray);
}

.form-input, .form-select {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--gray);
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s ease;
}

.form-input:focus, .form-select:focus {
  outline: none;
  border-color: var(--orange);
  box-shadow: 0 0 0 3px rgba(237, 137, 54, 0.1);
}

.modal-footer {
  padding: 15px 25px;
  border-top: 1px solid var(--gray-light);
  display: flex;
  justify-content: flex-end;
  gap: 15px;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cancel-btn {
  background-color: var(--gray-light);
  color: var(--text-gray);
}

.cancel-btn:hover {
  background-color: var(--gray);
  color: var(--text-dark);
}

.confirm-btn {
  background-color: var(--orange);
  color: white;
}

.confirm-btn:hover {
  background-color: var(--orange-dark);
  box-shadow: 0 4px 12px rgba(237, 137, 54, 0.2);
}
</style>