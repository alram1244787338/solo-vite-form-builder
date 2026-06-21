import { computed, ref } from 'vue'
import type { ComponentDefinition, ComponentType, FormComponent, FormSchema } from '../types/form'

const formSchema = ref<FormSchema>({
  formId: '',
  title: '未命名表单',
  description: '',
  components: []
})

const selectedComponentId = ref<string | null>(null)

const componentDefinitions: ComponentDefinition[] = [
  {
    type: 'input',
    name: '输入框',
    icon: '📝',
    defaultLabel: '输入框',
    defaultProps: { label: '输入框', placeholder: '请输入', required: false }
  },
  {
    type: 'textarea',
    name: '文本域',
    icon: '📄',
    defaultLabel: '文本域',
    defaultProps: { label: '文本域', placeholder: '请输入', required: false }
  },
  {
    type: 'select',
    name: '下拉选择',
    icon: '📋',
    defaultLabel: '下拉选择',
    defaultProps: { label: '下拉选择', placeholder: '请选择', required: false }
  },
  {
    type: 'radio',
    name: '单选框',
    icon: '🔘',
    defaultLabel: '单选框',
    defaultProps: { label: '单选框', required: false }
  },
  {
    type: 'checkbox',
    name: '复选框',
    icon: '☑️',
    defaultLabel: '复选框',
    defaultProps: { label: '复选框', required: false }
  },
  {
    type: 'button',
    name: '按钮',
    icon: '🔲',
    defaultLabel: '按钮',
    defaultProps: { label: '按钮' }
  },
  {
    type: 'divider',
    name: '分割线',
    icon: '➖',
    defaultLabel: '',
    defaultProps: { label: '' }
  }
]

function generateId(): string {
  return 'comp_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

function generateField(type: ComponentType, index: number): string {
  return `${type}_${index}`
}

export function useFormBuilder() {
  const selectedComponent = computed<FormComponent | null>(() => {
    if (!selectedComponentId.value) return null
    return (
      formSchema.value.components.find((c) => c.id === selectedComponentId.value) || null
    )
  })

  function setFormSchema(schema: FormSchema) {
    formSchema.value = schema
  }

  function selectComponent(id: string | null) {
    selectedComponentId.value = id
  }

  function resetForm() {
    formSchema.value = {
      formId: '',
      title: '未命名表单',
      description: '',
      components: []
    }
    selectedComponentId.value = null
  }

  function getComponentDefinition(type: ComponentType): ComponentDefinition | undefined {
    return componentDefinitions.find((def) => def.type === type)
  }

  function addComponent(type: ComponentType) {
    const def = getComponentDefinition(type)
    if (!def) return

    const sameTypeCount = formSchema.value.components.filter((c) => c.type === type).length
    const newComponent: FormComponent = {
      id: generateId(),
      type,
      field: generateField(type, sameTypeCount + 1),
      props: { ...def.defaultProps }
    }

    formSchema.value.components.push(newComponent)
    selectedComponentId.value = newComponent.id
  }

  function updateComponentProps(id: string, props: Partial<FormComponent['props']>) {
    const component = formSchema.value.components.find((c) => c.id === id)
    if (component) {
      component.props = { ...component.props, ...props }
    }
  }

  function removeComponent(id: string) {
    const index = formSchema.value.components.findIndex((c) => c.id === id)
    if (index > -1) {
      formSchema.value.components.splice(index, 1)
      if (selectedComponentId.value === id) {
        selectedComponentId.value = null
      }
    }
  }

  return {
    formSchema,
    selectedComponentId,
    selectedComponent,
    componentDefinitions,
    setFormSchema,
    selectComponent,
    resetForm,
    getComponentDefinition,
    addComponent,
    updateComponentProps,
    removeComponent
  }
}
