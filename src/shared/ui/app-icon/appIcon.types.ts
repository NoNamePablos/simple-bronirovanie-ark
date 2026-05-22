import type { APP_ICON_NAME, APP_ICON_SIZE } from './appIcon.constants'

export type AppIconName = keyof typeof APP_ICON_NAME

export type AppIconSize = typeof APP_ICON_SIZE[keyof typeof APP_ICON_SIZE]
