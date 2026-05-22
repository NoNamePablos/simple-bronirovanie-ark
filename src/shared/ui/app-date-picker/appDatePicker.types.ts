import type { APP_DATE_PICKER_APPEARANCE } from './appDatePicker.constants'

export type AppDatePickerAppearance
  = typeof APP_DATE_PICKER_APPEARANCE[keyof typeof APP_DATE_PICKER_APPEARANCE]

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
