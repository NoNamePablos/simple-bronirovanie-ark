import type { VariantProps } from 'class-variance-authority'
import type { APP_BUTTON_APPEARANCE, APP_BUTTON_SIZE, appButtonVariants } from './appButton.constants'
import type { AppIconName } from '@/shared/ui/app-icon'

export type AppButtonAppearance = typeof APP_BUTTON_APPEARANCE[keyof typeof APP_BUTTON_APPEARANCE]

export type AppButtonSize = typeof APP_BUTTON_SIZE[keyof typeof APP_BUTTON_SIZE]

export type AppButtonVariants = VariantProps<typeof appButtonVariants>

export interface AppButtonProps {
  ariaLabel?: string
  appearance?: AppButtonAppearance
  disabled?: boolean
  icon?: AppIconName
  iconButton?: boolean
  loading?: boolean
  size?: AppButtonSize
  type?: 'button' | 'reset' | 'submit'
}
