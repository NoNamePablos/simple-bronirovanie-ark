export interface HiddenContentContext {
  hasBadge: boolean
  hasEventNumber: boolean
  hasPeopleCount: boolean
  hasPhone: boolean
  heightPx: number
  widthPx: number
}

export interface HiddenContentState {
  showBadge: boolean
  showEventNumber: boolean
  showPhone: boolean
  showTime: boolean
  showTitle: boolean
}

const CARD_VERTICAL_PADDING_PX = 4
const EVENT_NUMBER_HEIGHT_PX = 8
const TITLE_HEIGHT_PX = 14
const WRAPPED_TITLE_HEIGHT_PX = 28
const BADGE_HEIGHT_PX = 12
const DETAILS_LINE_HEIGHT_PX = 14

const MIN_EVENT_NUMBER_WIDTH_PX = 20
const MIN_TITLE_WIDTH_PX = 20
const MIN_BADGE_WIDTH_PX = 34
const MIN_PHONE_WIDTH_PX = 52
const MIN_TIME_WIDTH_PX = 34
const MIN_SINGLE_LINE_GUEST_WIDTH_PX = 64

const canFitNextLine = (usedHeightPx: number, lineHeightPx: number, availableHeightPx: number): boolean => {
  return usedHeightPx + lineHeightPx <= availableHeightPx
}

export const getHiddenContentState = (context: HiddenContentContext): HiddenContentState => {
  const availableHeightPx = Math.max(context.heightPx - CARD_VERTICAL_PADDING_PX, 0)
  const titleHeightPx = context.hasEventNumber && context.hasPeopleCount && context.widthPx < MIN_SINGLE_LINE_GUEST_WIDTH_PX
    ? WRAPPED_TITLE_HEIGHT_PX
    : TITLE_HEIGHT_PX
  let usedHeightPx = 0

  const showEventNumber = context.hasEventNumber
    && context.widthPx >= MIN_EVENT_NUMBER_WIDTH_PX
    && canFitNextLine(usedHeightPx, EVENT_NUMBER_HEIGHT_PX, availableHeightPx)

  if (showEventNumber)
    usedHeightPx += EVENT_NUMBER_HEIGHT_PX

  const showTitle = context.widthPx >= MIN_TITLE_WIDTH_PX
    && canFitNextLine(usedHeightPx, titleHeightPx, availableHeightPx)

  if (showTitle)
    usedHeightPx += titleHeightPx

  const showBadge = context.hasBadge
    && context.widthPx >= MIN_BADGE_WIDTH_PX
    && canFitNextLine(usedHeightPx, BADGE_HEIGHT_PX, availableHeightPx)

  if (showBadge)
    usedHeightPx += BADGE_HEIGHT_PX

  const showPhone = context.hasPhone
    && context.widthPx >= MIN_PHONE_WIDTH_PX
    && canFitNextLine(usedHeightPx, DETAILS_LINE_HEIGHT_PX, availableHeightPx)

  if (showPhone)
    usedHeightPx += DETAILS_LINE_HEIGHT_PX

  const showTime = context.widthPx >= MIN_TIME_WIDTH_PX
    && canFitNextLine(usedHeightPx, DETAILS_LINE_HEIGHT_PX, availableHeightPx)

  return {
    showBadge,
    showEventNumber,
    showPhone,
    showTime,
    showTitle,
  }
}
