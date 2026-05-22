import type { ComputedRef, Ref } from 'vue'
import { computed, ref } from 'vue'

interface CanvasDragState {
  pointerStartX: number
  pointerStartY: number
  scrollStartLeft: number
  scrollStartTop: number
}

export interface UseScheduleCanvasDragParams {
  /** Scroll-container, который двигается при drag-pan жесте. */
  viewportRef: Ref<HTMLElement | null>
  /** Общий setter прокрутки, переиспользуемый с контроллером кастомного scrollbar. */
  setViewportScroll: (scrollLeft: number, scrollTop: number) => void
}

export interface UseScheduleCanvasDragReturn {
  isCanvasDragging: Ref<boolean>
  scheduleClass: ComputedRef<Record<string, boolean>>
  handleCanvasPointerDown: (event: PointerEvent) => void
  handleCanvasPointerMove: (event: PointerEvent) => void
  stopCanvasDrag: (event: PointerEvent) => void
}

const isCanvasDragTarget = (target: EventTarget | null): boolean => {
  return target instanceof HTMLElement
}

/**
 * Добавляет drag-pan поведение полотна без вмешательства в геометрию событий.
 * Контроллер хранит только pointer-сессию и делегирует изменение scroll наружу.
 */
export const useScheduleCanvasDrag = (params: UseScheduleCanvasDragParams): UseScheduleCanvasDragReturn => {
  const canvasDragState = ref<CanvasDragState | null>(null)
  const isCanvasDragging = ref<boolean>(false)

  const scheduleClass = computed<Record<string, boolean>>(() => ({
    'reservation-schedule--dragging': isCanvasDragging.value,
  }))

  const handleCanvasPointerDown = (event: PointerEvent): void => {
    if (event.button !== 0 || !isCanvasDragTarget(event.target))
      return

    const viewport = params.viewportRef.value

    if (!viewport)
      return

    event.preventDefault()
    canvasDragState.value = {
      pointerStartX: event.clientX,
      pointerStartY: event.clientY,
      scrollStartLeft: viewport.scrollLeft,
      scrollStartTop: viewport.scrollTop,
    }
    isCanvasDragging.value = true
    viewport.setPointerCapture(event.pointerId)
  }

  const handleCanvasPointerMove = (event: PointerEvent): void => {
    if (!canvasDragState.value)
      return

    event.preventDefault()

    params.setViewportScroll(
      canvasDragState.value.scrollStartLeft - (event.clientX - canvasDragState.value.pointerStartX),
      canvasDragState.value.scrollStartTop - (event.clientY - canvasDragState.value.pointerStartY),
    )
  }

  const stopCanvasDrag = (event: PointerEvent): void => {
    const viewport = params.viewportRef.value

    canvasDragState.value = null
    isCanvasDragging.value = false

    if (viewport?.hasPointerCapture(event.pointerId))
      viewport.releasePointerCapture(event.pointerId)
  }

  return {
    handleCanvasPointerDown,
    handleCanvasPointerMove,
    isCanvasDragging,
    scheduleClass,
    stopCanvasDrag,
  }
}
