import { ref } from 'vue'
import type { FormSchema } from '../types/form'

const formSchema = ref<FormSchema>({
  formId: '',
  title: '未命名表单',
  description: '',
  components: []
})

const selectedComponentId = ref<string | null>(null)

export function useFormBuilder() {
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

  return {
    formSchema,
    selectedComponentId,
    setFormSchema,
    selectComponent,
    resetForm
  }
}
