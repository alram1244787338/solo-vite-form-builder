<script setup lang="ts">
import { computed } from 'vue'
import { useFormBuilder } from '../composables/useFormBuilder'
import type { FormComponent } from '../types/form'

const props = defineProps<{
  component: FormComponent
}>()

const { selectedComponentId, selectComponent, getComponentDefinition, removeComponent } =
  useFormBuilder()

const isSelected = computed(() => selectedComponentId.value === props.component.id)
const definition = computed(() => getComponentDefinition(props.component.type))

function handleClick(e: MouseEvent) {
  e.stopPropagation()
  selectComponent(props.component.id)
}

function handleDelete(e: MouseEvent) {
  e.stopPropagation()
  removeComponent(props.component.id)
}
</script>

<template>
  <div
    class="form-item"
    :class="{ 'is-selected': isSelected }"
    @click="handleClick"
  >
    <div v-if="isSelected" class="item-toolbar">
      <span class="item-type">{{ definition?.name || component.type }}</span>
      <button class="delete-btn" @click="handleDelete">删除</button>
    </div>

    <template v-if="component.type === 'divider'">
      <div class="divider-preview">
        <span class="divider-line"></span>
        <span v-if="component.props.label" class="divider-text">{{ component.props.label }}</span>
        <span class="divider-line"></span>
      </div>
    </template>

    <template v-else-if="component.type === 'button'">
      <div class="field-preview">
        <label v-if="component.props.label" class="field-label">
          {{ component.props.label }}
          <span v-if="component.props.required" class="required-mark">*</span>
        </label>
        <div class="button-preview">
          {{ component.props.label || '按钮' }}
        </div>
      </div>
    </template>

    <template v-else>
      <div class="field-preview">
        <label v-if="component.props.label" class="field-label">
          {{ component.props.label }}
          <span v-if="component.props.required" class="required-mark">*</span>
        </label>

        <div class="field-control">
          <template v-if="component.type === 'input'">
            <input
              type="text"
              class="input-preview"
              :placeholder="component.props.placeholder"
              disabled
            />
          </template>

          <template v-else-if="component.type === 'textarea'">
            <textarea
              class="textarea-preview"
              :placeholder="component.props.placeholder"
              disabled
            ></textarea>
          </template>

          <template v-else-if="component.type === 'select'">
            <div class="select-preview">
              <span class="select-placeholder" v-if="component.props.placeholder">
                {{ component.props.placeholder }}
              </span>
              <span class="select-arrow">▼</span>
            </div>
          </template>

          <template v-else-if="component.type === 'radio'">
            <div class="radio-preview">
              <span class="radio-item">
                <span class="radio-dot"></span>
                <span class="radio-label">选项1</span>
              </span>
              <span class="radio-item">
                <span class="radio-dot"></span>
                <span class="radio-label">选项2</span>
              </span>
            </div>
          </template>

          <template v-else-if="component.type === 'checkbox'">
            <div class="checkbox-preview">
              <span class="checkbox-item">
                <span class="checkbox-box"></span>
                <span class="checkbox-label">选项A</span>
              </span>
              <span class="checkbox-item">
                <span class="checkbox-box"></span>
                <span class="checkbox-label">选项B</span>
              </span>
            </div>
          </template>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.form-item {
  position: relative;
  padding: var(--spacing-lg);
  margin-bottom: var(--spacing-md);
  background-color: var(--color-bg-container);
  border: 2px solid transparent;
  border-radius: var(--border-radius-base);
  cursor: pointer;
  transition: var(--transition-base);
}

.form-item:hover {
  border-color: var(--color-border-base);
}

.form-item.is-selected {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(24, 144, 255, 0.1);
}

.item-toolbar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 28px;
  padding: 0 var(--spacing-sm);
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: var(--color-primary);
  border-radius: var(--border-radius-base) var(--border-radius-base) 0 0;
  transform: translateY(-100%);
  font-size: var(--font-size-small);
  color: #fff;
}

.item-type {
  font-weight: 500;
}

.delete-btn {
  padding: 2px var(--spacing-sm);
  background-color: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: var(--border-radius-sm);
  color: #fff;
  font-size: var(--font-size-small);
  cursor: pointer;
  transition: var(--transition-base);
}

.delete-btn:hover {
  background-color: var(--color-error);
}

.field-preview {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.field-label {
  font-size: var(--font-size-base);
  font-weight: 500;
  color: var(--color-text-primary);
}

.required-mark {
  color: var(--color-error);
  margin-left: 2px;
}

.field-control {
  width: 100%;
}

.input-preview,
.textarea-preview,
.select-preview {
  width: 100%;
  padding: 6px 12px;
  border: 1px solid var(--color-border-base);
  border-radius: var(--border-radius-base);
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
  background-color: var(--color-bg-container);
  font-family: inherit;
}

.input-preview:disabled,
.textarea-preview:disabled {
  background-color: var(--color-bg-base);
  color: var(--color-text-secondary);
  cursor: not-allowed;
}

.textarea-preview {
  min-height: 80px;
  resize: vertical;
}

.select-preview {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 32px;
  background-color: var(--color-bg-base);
}

.select-placeholder {
  color: var(--color-text-placeholder);
}

.select-arrow {
  font-size: 10px;
  color: var(--color-text-secondary);
}

.radio-preview,
.checkbox-preview {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-lg);
}

.radio-item,
.checkbox-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
}

.radio-dot {
  width: 16px;
  height: 16px;
  border: 1px solid var(--color-border-base);
  border-radius: 50%;
  background-color: var(--color-bg-container);
}

.checkbox-box {
  width: 16px;
  height: 16px;
  border: 1px solid var(--color-border-base);
  border-radius: var(--border-radius-sm);
  background-color: var(--color-bg-container);
}

.button-preview {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 20px;
  background-color: var(--color-primary);
  color: #fff;
  font-size: var(--font-size-base);
  border-radius: var(--border-radius-base);
  user-select: none;
}

.divider-preview {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.divider-line {
  flex: 1;
  height: 1px;
  background-color: var(--color-border-base);
}

.divider-text {
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  white-space: nowrap;
}
</style>
