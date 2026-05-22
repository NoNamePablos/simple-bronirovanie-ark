import type { APP_BADGE_APPEARANCE } from './appBadge.constants'

export type AppBadgeAppearance = typeof APP_BADGE_APPEARANCE[keyof typeof APP_BADGE_APPEARANCE]

export interface AppBadgeProps {
  appearance?: AppBadgeAppearance
}
