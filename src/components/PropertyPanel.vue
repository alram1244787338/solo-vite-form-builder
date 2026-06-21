<script setup lang="ts">
</script>

<template>
  <aside class="property-panel">
    <div class="panel-header">
      <span class="panel-title">属性配置</span>
    </div>
    <div class="panel-content">
      <div class="placeholder">
        <p>属性编辑区</p>
        <p class="placeholder-desc">选中组件后编辑属性</p>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.property-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: var(--color-bg-container);
  border-left: 1px solid var(--color-border-light);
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

.placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: var(--color-text-placeholder);
  text-align: center;
  border: 1px dashed var(--color-border-base);
  border-radius: var(--border-radius-base);
}

.placeholder p {
  font-size: var(--font-size-base);
}

.placeholder-desc {
  margin-top: var(--spacing-sm);
  font-size: var(--font-size-small);
}
</style>
