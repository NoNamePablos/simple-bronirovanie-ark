import type { ComputedRef, Ref } from 'vue'
import type { ReservationScheduleModel, ReservationScheduleSelection } from '../model/reservationSchedule.types'
import { computed, ref } from 'vue'
import { formatMinutesAsTime, getMinutesFromTime } from '@/shared/lib/time'
import { SCHEDULE_HEADER_HEIGHT, SCHEDULE_SLOT_MINUTES } from '../model/schedule.constants'

interface SelectionPoint {
  columnIndex: number
  minutes: number
}

interface ActiveSelection {
  anchor: SelectionPoint
  focus: SelectionPoint
  pointerId: number
}

interface SelectionView {
  label: string
  style: Record<string, string>
}

export interface UseScheduleSelectionParams {
  gridRef: Ref<HTMLElement | null>
  model: ComputedRef<ReservationScheduleModel>
  selection: ComputedRef<null | ReservationScheduleSelection | undefined>
  updateSelection: (selection: null | ReservationScheduleSelection) => void
}

export interface UseScheduleSelectionReturn {
  hasActiveSelection: Ref<boolean>
  selectionView: ComputedRef<null | SelectionView>
  canStartCanvasDrag: (event: PointerEvent) => boolean
  clearSelection: () => void
  handleSelectionPointerCancel: (event: PointerEvent) => void
  handleSelectionPointerDown: (event: PointerEvent) => void
  handleSelectionPointerMove: (event: PointerEvent) => void
  handleSelectionPointerUp: (event: PointerEvent) => void
}

const clampNumber = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max)
}

const getOpeningMinutes = (model: ReservationScheduleModel): number => {
  return getMinutesFromTime(model.timeSlots[0]?.label ?? '00:00')
}

const getMaxSelectableMinutes = (model: ReservationScheduleModel): number => {
  return getOpeningMinutes(model) + Math.max(model.timeSlots.length - 1, 1) * SCHEDULE_SLOT_MINUTES
}

const isSelectionBlockedTarget = (target: EventTarget | null): boolean => {
  return target instanceof HTMLElement && Boolean(
    target.closest('.reservation-schedule__event, .reservation-schedule__selection-action'),
  )
}

const isSelectionActionTarget = (target: EventTarget | null): boolean => {
  return target instanceof HTMLElement && Boolean(target.closest('.reservation-schedule__selection-action'))
}

const getSelectionRange = (
  anchor: SelectionPoint,
  focus: SelectionPoint,
  model: ReservationScheduleModel,
): null | ReservationScheduleSelection => {
  const startColumnIndex = Math.min(anchor.columnIndex, focus.columnIndex)
  const endColumnIndex = Math.max(anchor.columnIndex, focus.columnIndex)
  const startMinutes = Math.min(anchor.minutes, focus.minutes)
  const endMinutes = Math.min(
    Math.max(anchor.minutes, focus.minutes) + SCHEDULE_SLOT_MINUTES,
    getMaxSelectableMinutes(model),
  )
  const columns = model.columns.slice(startColumnIndex, endColumnIndex + 1)

  if (!columns.length || startMinutes >= endMinutes)
    return null

  return {
    endMinutes,
    endTime: formatMinutesAsTime(endMinutes),
    startMinutes,
    startTime: formatMinutesAsTime(startMinutes),
    tableIds: columns.map((column): string => column.id),
    tableLabels: columns.map((column): string => column.label),
  }
}

export const useScheduleSelection = (params: UseScheduleSelectionParams): UseScheduleSelectionReturn => {
  const activeSelection = ref<ActiveSelection | null>(null)
  const hasActiveSelection = computed<boolean>(() => Boolean(activeSelection.value))

  const getSelectionPoint = (event: PointerEvent, shouldIgnoreBlockedTarget = false): null | SelectionPoint => {
    const grid = params.gridRef.value
    const model = params.model.value

    if (!grid || (!shouldIgnoreBlockedTarget && isSelectionBlockedTarget(event.target)) || !model.columns.length)
      return null

    const gridRect = grid.getBoundingClientRect()
    const xPx = event.clientX - gridRect.left
    const yPx = event.clientY - gridRect.top - SCHEDULE_HEADER_HEIGHT
    const bodyHeightPx = Math.max((model.timeSlots.length - 1) * model.grid.timeSlotHeightPx, model.grid.timeSlotHeightPx)
    const bodyWidthPx = model.columns.length * model.grid.tableColumnWidthPx

    if (xPx < model.grid.timeAxisWidthPx || yPx < 0 || xPx > model.grid.timeAxisWidthPx + bodyWidthPx)
      return null

    const columnOffsetPx = clampNumber(xPx - model.grid.timeAxisWidthPx, 0, Math.max(bodyWidthPx - 1, 0))
    const timeOffsetPx = clampNumber(yPx, 0, Math.max(bodyHeightPx - 1, 0))
    const columnIndex = clampNumber(
      Math.floor(columnOffsetPx / model.grid.tableColumnWidthPx),
      0,
      model.columns.length - 1,
    )
    const rowIndex = Math.floor(timeOffsetPx / model.grid.timeSlotHeightPx)

    return {
      columnIndex,
      minutes: getOpeningMinutes(model) + rowIndex * SCHEDULE_SLOT_MINUTES,
    }
  }

  const selectedRange = computed<null | ReservationScheduleSelection>(() => {
    if (!activeSelection.value)
      return params.selection.value ?? null

    return getSelectionRange(
      activeSelection.value.anchor,
      activeSelection.value.focus,
      params.model.value,
    )
  })

  const selectionView = computed<null | SelectionView>(() => {
    const selection = selectedRange.value
    const model = params.model.value

    if (!selection)
      return null

    const firstTableId = selection.tableIds[0]
    const lastTableId = selection.tableIds[selection.tableIds.length - 1]
    const startColumnIndex = model.columns.findIndex((column): boolean => column.id === firstTableId)
    const endColumnIndex = model.columns.findIndex((column): boolean => column.id === lastTableId)
    const openingMinutes = getOpeningMinutes(model)

    if (startColumnIndex < 0 || endColumnIndex < 0)
      return null

    const tableLabel = selection.tableLabels.length === 1
      ? `#${selection.tableLabels[0]}`
      : `#${selection.tableLabels[0]}-#${selection.tableLabels[selection.tableLabels.length - 1]}`

    return {
      label: `${tableLabel} · ${selection.startTime}-${selection.endTime}`,
      style: {
        height: `${((selection.endMinutes - selection.startMinutes) / SCHEDULE_SLOT_MINUTES) * model.grid.timeSlotHeightPx}px`,
        left: `${model.grid.timeAxisWidthPx + startColumnIndex * model.grid.tableColumnWidthPx}px`,
        top: `${((selection.startMinutes - openingMinutes) / SCHEDULE_SLOT_MINUTES) * model.grid.timeSlotHeightPx}px`,
        width: `${(endColumnIndex - startColumnIndex + 1) * model.grid.tableColumnWidthPx}px`,
      },
    }
  })

  const canStartCanvasDrag = (event: PointerEvent): boolean => {
    if (isSelectionActionTarget(event.target))
      return false

    if (event.shiftKey)
      return true

    return !isSelectionBlockedTarget(event.target) && getSelectionPoint(event) === null
  }

  const clearSelection = (): void => {
    activeSelection.value = null
    params.updateSelection(null)
  }

  const handleSelectionPointerDown = (event: PointerEvent): void => {
    if (event.button !== 0 || event.shiftKey)
      return

    const point = getSelectionPoint(event, true)

    if (!point)
      return

    event.preventDefault()
    activeSelection.value = {
      anchor: point,
      focus: point,
      pointerId: event.pointerId,
    }

    if (event.currentTarget instanceof HTMLElement)
      event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handleSelectionPointerMove = (event: PointerEvent): void => {
    if (!activeSelection.value || activeSelection.value.pointerId !== event.pointerId)
      return

    const point = getSelectionPoint(event)

    if (!point)
      return

    event.preventDefault()
    activeSelection.value = {
      ...activeSelection.value,
      focus: point,
    }
  }

  const handleSelectionPointerUp = (event: PointerEvent): void => {
    if (!activeSelection.value || activeSelection.value.pointerId !== event.pointerId)
      return

    const focus = getSelectionPoint(event, true) ?? activeSelection.value.focus
    const selection = getSelectionRange(
      activeSelection.value.anchor,
      focus,
      params.model.value,
    )

    activeSelection.value = null
    params.updateSelection(selection)

    if (event.currentTarget instanceof HTMLElement && event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId)
  }

  const handleSelectionPointerCancel = (event: PointerEvent): void => {
    if (!activeSelection.value || activeSelection.value.pointerId !== event.pointerId)
      return

    activeSelection.value = null

    if (event.currentTarget instanceof HTMLElement && event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId)
  }

  return {
    canStartCanvasDrag,
    clearSelection,
    handleSelectionPointerCancel,
    handleSelectionPointerDown,
    handleSelectionPointerMove,
    handleSelectionPointerUp,
    hasActiveSelection,
    selectionView,
  }
}
