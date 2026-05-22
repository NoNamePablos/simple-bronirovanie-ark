import type { ComputedRef, Ref } from 'vue'
import { useResizeObserver } from '@vueuse/core'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

interface ScrollbarDragState {
  pointerStartX: number
  scrollStartLeft: number
}

export interface ScrollbarMetrics {
  clientWidth: number
  scrollLeft: number
  scrollWidth: number
}

export interface UseScheduleScrollbarParams {
  contentWidth: ComputedRef<number>
  gridRef: Ref<HTMLElement | null>
  scrollStepPx: ComputedRef<number>
  viewportRef: Ref<HTMLElement | null>
}

export interface UseScheduleScrollbarReturn {
  hasScrollableContent: ComputedRef<boolean>
  scrollbarAriaValueMax: ComputedRef<number>
  scrollbarAriaValueNow: ComputedRef<number>
  scrollbarMetrics: Ref<ScrollbarMetrics>
  scrollbarThumbRef: Ref<HTMLElement | null>
  scrollbarThumbStyle: ComputedRef<Record<string, string>>
  scrollbarTrackRef: Ref<HTMLElement | null>
  handleScrollbarKeydown: (event: KeyboardEvent) => void
  handleScrollbarThumbPointerDown: (event: PointerEvent) => void
  handleScrollbarThumbPointerMove: (event: PointerEvent) => void
  handleScrollbarThumbPointerUp: (event: PointerEvent) => void
  handleScrollbarTrackPointerDown: (event: PointerEvent) => void
  handleViewportScroll: () => void
  setViewportScroll: (scrollLeft: number, scrollTop: number) => void
}

const clampNumber = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max)
}

export const useScheduleScrollbar = (params: UseScheduleScrollbarParams): UseScheduleScrollbarReturn => {
  const scrollbarTrackRef = ref<HTMLElement | null>(null)
  const scrollbarThumbRef = ref<HTMLElement | null>(null)
  const scrollbarMetrics = ref<ScrollbarMetrics>({
    clientWidth: 0,
    scrollLeft: 0,
    scrollWidth: 0,
  })
  const scrollbarDragState = ref<null | ScrollbarDragState>(null)
  let scrollbarMetricsFrame: null | number = null

  // TODO: Вернуться к виртуализации колонок, если реальные данные станут заметно тяжелее тестового набора.
  const maxScrollLeft = computed<number>(() => {
    return Math.max(scrollbarMetrics.value.scrollWidth - scrollbarMetrics.value.clientWidth, 0)
  })

  const hasScrollableContent = computed<boolean>(() => maxScrollLeft.value > 1)

  const scrollbarThumbWidthPercent = computed<number>(() => {
    if (!scrollbarMetrics.value.scrollWidth)
      return 100

    return Math.min(Math.max((scrollbarMetrics.value.clientWidth / scrollbarMetrics.value.scrollWidth) * 100, 8), 100)
  })

  const scrollbarThumbLeftPercent = computed<number>(() => {
    if (!hasScrollableContent.value)
      return 0

    const availableTrackPercent = 100 - scrollbarThumbWidthPercent.value

    return (scrollbarMetrics.value.scrollLeft / maxScrollLeft.value) * availableTrackPercent
  })

  const scrollbarThumbStyle = computed<Record<string, string>>(() => ({
    left: `${scrollbarThumbLeftPercent.value}%`,
    width: `${scrollbarThumbWidthPercent.value}%`,
  }))

  const scrollbarAriaValueNow = computed<number>(() => Math.round(scrollbarMetrics.value.scrollLeft))

  const scrollbarAriaValueMax = computed<number>(() => Math.round(maxScrollLeft.value))

  const readScrollbarMetrics = (): void => {
    const viewport = params.viewportRef.value

    if (!viewport)
      return

    scrollbarMetrics.value = {
      clientWidth: viewport.clientWidth,
      scrollLeft: viewport.scrollLeft,
      scrollWidth: viewport.scrollWidth,
    }
  }

  const updateScrollbarMetrics = (): void => {
    if (typeof window === 'undefined') {
      readScrollbarMetrics()

      return
    }

    if (scrollbarMetricsFrame !== null)
      return

    scrollbarMetricsFrame = window.requestAnimationFrame((): void => {
      scrollbarMetricsFrame = null
      readScrollbarMetrics()
    })
  }

  const setViewportScrollLeft = (scrollLeft: number): void => {
    const viewport = params.viewportRef.value

    if (!viewport)
      return

    viewport.scrollLeft = clampNumber(scrollLeft, 0, maxScrollLeft.value)
    updateScrollbarMetrics()
  }

  const setViewportScroll = (scrollLeft: number, scrollTop: number): void => {
    const viewport = params.viewportRef.value

    if (!viewport)
      return

    viewport.scrollLeft = clampNumber(scrollLeft, 0, maxScrollLeft.value)
    viewport.scrollTop = Math.max(scrollTop, 0)
    updateScrollbarMetrics()
  }

  const handleViewportScroll = (): void => {
    updateScrollbarMetrics()
  }

  const getTrackAvailableWidthPx = (): number => {
    const track = scrollbarTrackRef.value
    const thumb = scrollbarThumbRef.value

    if (!track || !thumb)
      return 0

    return Math.max(track.clientWidth - thumb.clientWidth, 1)
  }

  const getScrollLeftFromTrackClientX = (clientX: number): number => {
    const track = scrollbarTrackRef.value
    const thumb = scrollbarThumbRef.value

    if (!track || !thumb)
      return 0

    const trackBox = track.getBoundingClientRect()
    const availableWidthPx = getTrackAvailableWidthPx()
    const targetLeftPx = clampNumber(clientX - trackBox.left - thumb.clientWidth / 2, 0, availableWidthPx)

    return (targetLeftPx / availableWidthPx) * maxScrollLeft.value
  }

  const handleScrollbarTrackPointerDown = (event: PointerEvent): void => {
    if (!hasScrollableContent.value)
      return

    event.preventDefault()
    setViewportScrollLeft(getScrollLeftFromTrackClientX(event.clientX))
  }

  const handleScrollbarThumbPointerDown = (event: PointerEvent): void => {
    if (!hasScrollableContent.value)
      return

    event.preventDefault()
    scrollbarDragState.value = {
      pointerStartX: event.clientX,
      scrollStartLeft: scrollbarMetrics.value.scrollLeft,
    }

    const thumb = event.currentTarget

    if (thumb instanceof HTMLElement)
      thumb.setPointerCapture(event.pointerId)
  }

  const handleScrollbarThumbPointerMove = (event: PointerEvent): void => {
    if (!scrollbarDragState.value)
      return

    event.preventDefault()

    const availableWidthPx = getTrackAvailableWidthPx()
    const dragDistancePx = event.clientX - scrollbarDragState.value.pointerStartX
    const scrollDistancePx = (dragDistancePx / availableWidthPx) * maxScrollLeft.value

    setViewportScrollLeft(scrollbarDragState.value.scrollStartLeft + scrollDistancePx)
  }

  const handleScrollbarThumbPointerUp = (event: PointerEvent): void => {
    scrollbarDragState.value = null

    const thumb = event.currentTarget

    if (thumb instanceof HTMLElement && thumb.hasPointerCapture(event.pointerId))
      thumb.releasePointerCapture(event.pointerId)
  }

  const handleScrollbarKeydown = (event: KeyboardEvent): void => {
    const keyStepPx = params.scrollStepPx.value
    const keyActions: Record<string, number> = {
      ArrowLeft: -keyStepPx,
      ArrowRight: keyStepPx,
      End: maxScrollLeft.value - scrollbarMetrics.value.scrollLeft,
      Home: -scrollbarMetrics.value.scrollLeft,
      PageDown: scrollbarMetrics.value.clientWidth,
      PageUp: -scrollbarMetrics.value.clientWidth,
    }
    const scrollDeltaPx = keyActions[event.key]

    if (scrollDeltaPx === undefined)
      return

    event.preventDefault()
    setViewportScrollLeft(scrollbarMetrics.value.scrollLeft + scrollDeltaPx)
  }

  useResizeObserver(params.viewportRef, (): void => {
    updateScrollbarMetrics()
  })

  useResizeObserver(params.gridRef, (): void => {
    updateScrollbarMetrics()
  })

  onMounted((): void => {
    readScrollbarMetrics()
  })

  onBeforeUnmount((): void => {
    if (scrollbarMetricsFrame === null)
      return

    window.cancelAnimationFrame(scrollbarMetricsFrame)
    scrollbarMetricsFrame = null
  })

  watch(
    () => params.contentWidth.value,
    async (): Promise<void> => {
      await nextTick()
      readScrollbarMetrics()
    },
  )

  return {
    handleScrollbarKeydown,
    handleScrollbarThumbPointerDown,
    handleScrollbarThumbPointerMove,
    handleScrollbarThumbPointerUp,
    handleScrollbarTrackPointerDown,
    handleViewportScroll,
    hasScrollableContent,
    scrollbarAriaValueMax,
    scrollbarAriaValueNow,
    scrollbarMetrics,
    scrollbarThumbRef,
    scrollbarThumbStyle,
    scrollbarTrackRef,
    setViewportScroll,
  }
}
