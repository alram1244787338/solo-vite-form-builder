<script setup lang="ts">
import { useFormBuilder } from '../composables/useFormBuilder'
import type { ComponentType } from '../types/form'

const { componentDefinitions, addComponent } = useFormBuilder()

function handleClick(type: ComponentType) {
  addComponent(type)
}
</script>

<template>
  <aside class="left-panel">
    <div class="panel-header">
      <span class="panel-title">组件面板</span>
    </div>
    <div class="panel-content">
      <div class="component-grid">
        <div
          v-for="def in componentDefinitions"
          :key="def.type"
          class="component-card"
          @click="handleClick(def.type)"
        >
          <span class="component-icon">{{ def.icon }}</span>
          <span class="component-name">{{ def.name }}</span>
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.left-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: var(--color-bg-container);
  border-right: 1px solid var(--color-border-light);
}

.panel-header {
  height: 48px;
  padding: 0 var(--spacing-lg);
  display: flex;
  align-items: center;
  border-bottom: 1px solid var(--color-border-light);
}

.panel-title {
  font-size: var(--font-size-large);
  font-weight: 600;
  color: var(--color-text-primary);
}

.panel-content {
  flex: 1;
  padding: var(--spacing-md);
  overflow-y: auto;
}

.component-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-sm);
}

.component-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-md) var(--spacing-sm);
  background-color: var(--color-bg-base);
  border: 1px solid var(--color-border-light);
  border-radius: var(--border-radius-base);
  cursor: pointer;
  transition: var(--transition-base);
  user-select: none;
}

.component-card:hover {
  border-color: var(--color-primary);
  background-color: rgba(24, 144, 255, 0.05);
  transform: translateY(-1px);
}

.component-card:active {
  transform: translateY(0);
}

.component-icon {
  font-size: 24px;
  line-height: 1;
}

.component-name {
  font-size: var(--font-size-small);
  color: var(--color-text-primary);
}
</style>
