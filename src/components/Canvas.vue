<script setup lang="ts">
import { useFormBuilder } from '../composables/useFormBuilder'
import FormItem from './FormItem.vue'

const { formSchema, selectComponent } = useFormBuilder()

function handleCanvasClick() {
  selectComponent(null)
}
</script>

<template>
  <main class="canvas">
    <div class="canvas-toolbar">
      <span class="canvas-title">画布预览</span>
    </div>
    <div class="canvas-content" @click="handleCanvasClick">
      <div class="canvas-area">
        <template v-if="formSchema.components.length === 0">
          <div class="placeholder">
            <p>表单画布区域</p>
            <p class="placeholder-desc">点击左侧组件添加到此处</p>
          </div>
        </template>
        <template v-else>
          <FormItem
            v-for="comp in formSchema.components"
            :key="comp.id"
            :component="comp"
          />
        </template>
      </div>
    </div>
  </main>
</template>

<style scoped>
.canvas {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: var(--color-bg-base);
}

.canvas-toolbar {
  height: 48px;
  padding: 0 var(--spacing-lg);
  display: flex;
  align-items: center;
  background-color: var(--color-bg-container);
  border-bottom: 1px solid var(--color-border-light);
}

.canvas-title {
  font-size: var(--font-size-large);
  font-weight: 600;
  color: var(--color-text-primary);
}

.canvas-content {
  flex: 1;
  padding: var(--spacing-xl);
  overflow-y: auto;
  display: flex;
  justify-content: center;
}

.canvas-area {
  width: 100%;
  max-width: 800px;
  min-height: 600px;
  background-color: var(--color-bg-container);
  border-radius: var(--border-radius-lg);
  box-shadow: 0 2px 8px var(--color-shadow);
  padding: var(--spacing-xl);
}

.placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300px;
  color: var(--color-text-placeholder);
  text-align: center;
  border: 2px dashed var(--color-border-base);
  border-radius: var(--border-radius-lg);
}

.placeholder p {
  font-size: var(--font-size-large);
  font-weight: 500;
}

.placeholder-desc {
  margin-top: var(--spacing-md);
  font-size: var(--font-size-base);
  font-weight: normal;
  opacity: 0.8;
}
</style>
