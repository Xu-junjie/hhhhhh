<template>
  <div class="toast" :class="{ show: isShow }">
    {{ message }}
  </div>
</template>

<script setup>
import { defineProps, defineEmits, onMounted } from 'vue';

const props = defineProps({
  message: {
    type: String,
    default: ''
  },
  isShow: {
    type: Boolean,
    default: false
  },
  duration: {
    type: Number,
    default: 1500
  }
});

const emit = defineEmits(['close']);

onMounted(() => {
  if (props.isShow) {
    setTimeout(() => {
      emit('close');
    }, props.duration);
  }
});
</script>

<style scoped>
.toast {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(0.9);
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 12px 20px;
  border-radius: 8px;
  font-size: 16px;
  z-index: 9999;
  opacity: 0;
  transition: opacity 0.3s, transform 0.3s;
}

.toast.show {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}
</style>