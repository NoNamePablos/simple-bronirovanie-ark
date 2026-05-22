import type { VariantProps } from 'class-variance-authority'
import type { APP_BADGE_APPEARANCE, appBadgeVariants } from './appBadge.constants'

export type AppBadgeAppearance = typeof APP_BADGE_APPEARANCE[keyof typeof APP_BADGE_APPEARANCE]

export type AppBadgeVariants = VariantProps<typeof appBadgeVariants>

export interface AppBadgeProps {
  appearance?: AppBadgeAppearance
}
