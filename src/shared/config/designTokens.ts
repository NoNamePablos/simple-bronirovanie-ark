export const DESIGN_TOKENS = {
  headerHeight: 44,
  minEventHeight: 32,
  overlapOffset: 4,
  tableColumnWidth: 80,
  timeAxisWidth: 52,
  timeSlotHeight: 40,
} as const

export type DesignTokens = typeof DESIGN_TOKENS
