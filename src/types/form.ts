export interface FormSchema {
  formId?: string
  title?: string
  description?: string
  components: FormComponent[]
}

export interface FormComponent {
  id: string
  type: string
  label?: string
  field?: string
  props?: Record<string, any>
  children?: FormComponent[]
}

export type ComponentType =
  | 'input'
  | 'textarea'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'date-picker'
  | 'time-picker'
  | 'switch'
  | 'slider'
  | 'upload'
  | 'button'
  | 'divider'
  | 'text'
