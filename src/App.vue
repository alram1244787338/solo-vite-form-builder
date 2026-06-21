<script setup lang="ts">
import LeftPanel from './components/LeftPanel.vue'
import Canvas from './components/Canvas.vue'
import PropertyPanel from './components/PropertyPanel.vue'
</script>

<template>
  <div class="app-container">
    <header class="app-header">
      <div class="header-title">可视化表单构建器</div>
    </header>
    <div class="app-body">
      <LeftPanel class="left-panel" />
      <Canvas class="canvas" />
      <PropertyPanel class="property-panel" />
    </div>
  </div>
</template>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  background-color: var(--color-bg-base);
}

.app-header {
  height: var(--header-height);
  background-color: var(--color-bg-container);
  border-bottom: 1px solid var(--color-border-light);
  display: flex;
  align-items: center;
  padding: 0 var(--spacing-lg);
  box-shadow: 0 1px 4px var(--color-shadow);
  z-index: 10;
}

.header-title {
  font-size: var(--font-size-title);
  font-weight: 600;
  color: var(--color-text-primary);
}

.app-body {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.left-panel {
  width: var(--sidebar-width);
  flex-shrink: 0;
}

.canvas {
  flex: 1;
  overflow: auto;
}

.property-panel {
  width: var(--property-panel-width);
  flex-shrink: 0;
}
</style>
