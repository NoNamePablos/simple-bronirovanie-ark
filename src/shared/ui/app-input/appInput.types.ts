import type { APP_INPUT_SIZE } from './appInput.constants'
import type { AppIconName } from '@/shared/ui/app-icon'

export type AppInputSize = typeof APP_INPUT_SIZE[keyof typeof APP_INPUT_SIZE]

export interface AppInputProps {
  ariaLabel?: string
  disabled?: boolean
  icon?: AppIconName
  modelValue?: string
  placeholder?: string
  size?: AppInputSize
  type?: 'email' | 'search' | 'tel' | 'text'
}

export interface AppInputEmits {
  'update:modelValue': [value: string]
}
