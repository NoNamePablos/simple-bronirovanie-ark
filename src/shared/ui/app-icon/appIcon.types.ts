import type { VariantProps } from 'class-variance-authority'
import type { APP_ICON_NAME, appIconVariants } from './appIcon.constants'

export type AppIconName = keyof typeof APP_ICON_NAME

export type AppIconSize = NonNullable<VariantProps<typeof appIconVariants>['size']>
