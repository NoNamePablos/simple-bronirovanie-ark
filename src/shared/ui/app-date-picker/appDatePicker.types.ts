import type { VariantProps } from 'class-variance-authority'
import type { APP_DATE_PICKER_APPEARANCE, appDatePickerVariants } from './appDatePicker.constants'

export type AppDatePickerAppearance
  = typeof APP_DATE_PICKER_APPEARANCE[keyof typeof APP_DATE_PICKER_APPEARANCE]

export type AppDatePickerVariants = VariantProps<typeof appDatePickerVariants>

export interface AppDatePickerProps {
  appearance?: AppDatePickerAppearance
  date: string
  disabled?: boolean
  type?: 'button' | 'reset' | 'submit'
  weekday: string
}

export interface AppDatePickerEmits {
  select: []
}
