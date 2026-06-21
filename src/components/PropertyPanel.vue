<script setup lang="ts">
import { computed } from 'vue'
import { useFormBuilder } from '../composables/useFormBuilder'

const { selectedComponent, getComponentDefinition, updateComponentProps } = useFormBuilder()

const definition = computed(() =>
  selectedComponent.value ? getComponentDefinition(selectedComponent.value.type) : null
)

const hasLabel = computed(
  () => selectedComponent.value && selectedComponent.value.type !== 'divider'
)
const hasPlaceholder = computed(() => {
  if (!selectedComponent.value) return false
  return ['input', 'textarea', 'select'].includes(selectedComponent.value.type)
})
const hasRequired = computed(() => {
  if (!selectedComponent.value) return false
  return ['input', 'textarea', 'select', 'radio', 'checkbox'].includes(
    selectedComponent.value.type
  )
})

function handleLabelChange(e: Event) {
  if (!selectedComponent.value) return
  const target = e.target as HTMLInputElement
  updateComponentProps(selectedComponent.value.id, { label: target.value })
}

function handlePlaceholderChange(e: Event) {
  if (!selectedComponent.value) return
  const target = e.target as HTMLInputElement
  updateComponentProps(selectedComponent.value.id, { placeholder: target.value })
}

function handleRequiredChange(e: Event) {
  if (!selectedComponent.value) return
  const target = e.target as HTMLInputElement
  updateComponentProps(selectedComponent.value.id, { required: target.checked })
}
</script>

<template>
  <aside class="property-panel">
    <div class="panel-header">
      <span class="panel-title">属性配置</span>
    </div>
    <div class="panel-content">
      <template v-if="!selectedComponent">
        <div class="placeholder">
          <p>属性编辑区</p>
          <p class="placeholder-desc">选中画布组件后编辑属性</p>
        </div>
      </template>

      <template v-else>
        <div class="prop-section">
          <div class="prop-section-title">基础信息</div>
          <div class="prop-row">
            <span class="prop-label">组件类型</span>
            <span class="prop-value">{{ definition?.name || selectedComponent.type }}</span>
          </div>
          <div class="prop-row">
            <span class="prop-label">字段标识</span>
            <span class="prop-value">{{ selectedComponent.field }}</span>
          </div>
        </div>

        <div v-if="hasLabel" class="prop-section">
          <div class="prop-section-title">显示属性</div>
          <div class="prop-form-item">
            <label class="form-label">标签名称</label>
            <input
              type="text"
              class="form-input"
              :value="selectedComponent.props.label || ''"
              @input="handleLabelChange"
              placeholder="请输入标签名称"
            />
          </div>
        </div>

        <div v-if="hasPlaceholder" class="prop-section">
          <div class="prop-section-title">占位提示</div>
          <div class="prop-form-item">
            <label class="form-label">Placeholder</label>
            <input
              type="text"
              class="form-input"
              :value="selectedComponent.props.placeholder || ''"
              @input="handlePlaceholderChange"
              placeholder="请输入占位提示文字"
            />
          </div>
        </div>

        <div v-if="hasRequired" class="prop-section">
          <div class="prop-section-title">校验规则</div>
          <div class="prop-form-item checkbox-item">
            <label class="form-checkbox-label">
              <input
                type="checkbox"
                :checked="!!selectedComponent.props.required"
                @change="handleRequiredChange"
              />
              <span>是否必填</span>
            </label>
          </div>
        </div>
      </template>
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

.prop-section {
  margin-bottom: var(--spacing-lg);
  padding-bottom: var(--spacing-lg);
  border-bottom: 1px solid var(--color-border-light);
}

.prop-section:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.prop-section-title {
  font-size: var(--font-size-base);
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-md);
}

.prop-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-sm) 0;
  font-size: var(--font-size-base);
}

.prop-label {
  color: var(--color-text-secondary);
}

.prop-value {
  color: var(--color-text-primary);
  font-weight: 500;
}

.prop-form-item {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.form-label {
  font-size: var(--font-size-small);
  color: var(--color-text-secondary);
}

.form-input {
  width: 100%;
  padding: 6px 12px;
  border: 1px solid var(--color-border-base);
  border-radius: var(--border-radius-base);
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
  background-color: var(--color-bg-container);
  font-family: inherit;
  transition: var(--transition-base);
  outline: none;
}

.form-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
}

.form-input::placeholder {
  color: var(--color-text-placeholder);
}

.checkbox-item {
  padding: var(--spacing-xs) 0;
}

.form-checkbox-label {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
  cursor: pointer;
}

.form-checkbox-label input[type='checkbox'] {
  width: 16px;
  height: 16px;
  cursor: pointer;
}
</style>
