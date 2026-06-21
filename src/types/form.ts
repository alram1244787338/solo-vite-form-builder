export interface FormSchema {
  formId?: string
  title?: string
  description?: string
  components: FormComponent[]
}

export interface FormComponentProps {
  label?: string
  placeholder?: string
  required?: boolean
  [key: string]: any
}

export interface FormComponent {
  id: string
  type: ComponentType
  field: string
  props: FormComponentProps
  children?: FormComponent[]
}

export type ComponentType =
  | 'input'
  | 'textarea'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'button'
  | 'divider'

export interface ComponentDefinition {
  type: ComponentType
  name: string
  icon: string
  defaultLabel: string
  defaultProps: FormComponentProps
}
