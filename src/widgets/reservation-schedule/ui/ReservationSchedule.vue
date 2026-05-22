<script setup lang="ts">
import type { ReservationScheduleEmits, ReservationScheduleProps } from '../model/reservationSchedule.types'
import { computed, ref, toRef } from 'vue'
import { AppButton, AppEventCard, AppScaleControl } from '@/shared/ui'
import { useScheduleCanvasDrag } from '../controller/useScheduleCanvasDrag'
import { useScheduleScrollbar } from '../controller/useScheduleScrollbar'
import { useScheduleSelection } from '../controller/useScheduleSelection'

defineOptions({
  name: 'ReservationSchedule',
})

const props = withDefaults(defineProps<ReservationScheduleProps>(), {
  decreaseScaleDisabled: false,
  increaseScaleDisabled: false,
  showScaleControl: false,
})

const emit = defineEmits<ReservationScheduleEmits>()

const viewportRef = ref<HTMLElement | null>(null)
const gridRef = ref<HTMLElement | null>(null)

const scheduleGridStyle = computed<Record<string, string>>(() => {
  return {
    'gridTemplateColumns': props.model.grid.gridTemplateColumns,
    'gridTemplateRows': props.model.grid.gridTemplateRows,
    'minHeight': `${props.model.grid.minHeightPx}px`,
    '--schedule-time-axis-width': `${props.model.grid.timeAxisWidthPx}px`,
    'width': `${props.model.grid.widthPx}px`,
  }
})

const scheduleGridWidth = computed<number>(() => props.model.grid.widthPx)
const scheduleScrollStep = computed<number>(() => props.model.grid.tableColumnWidthPx)
const scheduleModel = toRef(props, 'model')
const scheduleSelection = toRef(props, 'selection')

const {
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
} = useScheduleScrollbar({
  contentWidth: scheduleGridWidth,
  gridRef,
  scrollStepPx: scheduleScrollStep,
  viewportRef,
})

const {
  canStartCanvasDrag,
  handleSelectionPointerCancel,
  handleSelectionPointerDown,
  handleSelectionPointerMove,
  handleSelectionPointerUp,
  hasActiveSelection,
  selectionView,
} = useScheduleSelection({
  gridRef,
  model: scheduleModel,
  selection: scheduleSelection,
  updateSelection: (selection): void => {
    emit('updateSelection', selection)
  },
})

const {
  handleCanvasPointerDown,
  handleCanvasPointerMove,
  scheduleClass,
  stopCanvasDrag,
} = useScheduleCanvasDrag({
  canStartDrag: canStartCanvasDrag,
  setViewportScroll,
  viewportRef,
})

const getTableHeaderStyle = (columnIndex: number): Record<string, string> => ({
  gridColumn: `${columnIndex + 2}`,
  gridRow: '1',
})

const getTimeCellStyle = (slotIndex: number): Record<string, string> => ({
  gridColumn: '1',
  gridRow: `${slotIndex + 2}`,
})

const getRowLineStyle = (slotIndex: number): Record<string, string> => ({
  top: `${slotIndex * props.model.grid.timeSlotHeightPx}px`,
})

const getColumnLineStyle = (columnIndex: number): Record<string, string> => ({
  left: `${props.model.grid.timeAxisWidthPx + columnIndex * props.model.grid.tableColumnWidthPx}px`,
})

const getEventStyle = (event: ReservationScheduleProps['model']['events'][number]): Record<string, string> => {
  return {
    '--schedule-event-base-width': `${event.widthPx}px`,
    '--schedule-event-hover-max-width': `${props.model.grid.tableColumnWidthPx}px`,
    '--schedule-event-hover-z-index': `${event.zIndex + 1000}`,
    'height': `${event.heightPx}px`,
    'left': `${event.leftPx}px`,
    'top': `${event.topPx}px`,
    'width': `${event.widthPx}px`,
    'zIndex': event.zIndex.toString(),
  }
}

const getEventAriaLabel = (event: ReservationScheduleProps['model']['events'][number]): string => {
  return [
    event.eventNumber,
    event.guestName,
    event.peopleCount,
    event.title,
    event.badge,
    event.phone,
    event.time,
  ]
    .filter(Boolean)
    .join(', ')
}

const currentTimeLabelStyle = computed<Record<string, string>>(() => ({
  left: `${scrollbarMetrics.value.scrollLeft}px`,
  top: `${props.currentTime?.offsetPx ?? 0}px`,
}))

const currentTimeLineStyle = computed<Record<string, string>>(() => ({
  left: `${scrollbarMetrics.value.scrollLeft + props.model.grid.timeAxisWidthPx}px`,
  top: `${props.currentTime?.offsetPx ?? 0}px`,
}))

const handleDecreaseScale = (): void => {
  emit('decreaseScale')
}

const handleIncreaseScale = (): void => {
  emit('increaseScale')
}

const handleCreateReservation = (): void => {
  if (!props.selection)
    return

  emit('createReservation', props.selection)
}

const handleViewportPointerCancel = (event: PointerEvent): void => {
  handleSelectionPointerCancel(event)
  stopCanvasDrag(event)
}

const handleViewportPointerLeave = (event: PointerEvent): void => {
  handleSelectionPointerCancel(event)
  stopCanvasDrag(event)
}

const handleViewportPointerUp = (event: PointerEvent): void => {
  handleSelectionPointerUp(event)
  stopCanvasDrag(event)
}
</script>

<template>
  <section
    class="reservation-schedule"
    :class="[scheduleClass, { 'reservation-schedule--selecting': hasActiveSelection }]"
  >
    <div
      ref="viewportRef"
      class="reservation-schedule__viewport"
      @pointercancel="handleViewportPointerCancel"
      @pointerdown="handleCanvasPointerDown"
      @pointerdown.capture="handleSelectionPointerDown"
      @pointerleave="handleViewportPointerLeave"
      @pointermove="handleCanvasPointerMove"
      @pointermove.capture="handleSelectionPointerMove"
      @pointerup="handleViewportPointerUp"
      @scroll="handleViewportScroll"
    >
      <div
        ref="gridRef"
        class="reservation-schedule__grid"
        :style="scheduleGridStyle"
      >
        <div class="reservation-schedule__corner" />

        <div
          v-for="(column, columnIndex) in props.model.columns"
          :key="column.id"
          v-memo="[column]"
          class="reservation-schedule__table-header"
          :style="getTableHeaderStyle(columnIndex)"
        >
          <span class="reservation-schedule__table-title">
            <strong>#{{ column.label }}</strong>
            <span>{{ column.capacity }} чел</span>
          </span>
          <span class="reservation-schedule__table-zone">
            {{ column.zoneId.toLowerCase() }}
          </span>
        </div>

        <div
          v-for="(timeSlot, slotIndex) in props.model.timeSlots"
          :key="timeSlot.id"
          v-memo="[timeSlot]"
          class="reservation-schedule__time-cell"
          :style="getTimeCellStyle(slotIndex)"
        >
          {{ timeSlot.label }}
        </div>

        <div class="reservation-schedule__canvas">
          <span
            v-for="(timeSlot, slotIndex) in props.model.timeSlots"
            :key="timeSlot.id"
            v-memo="[timeSlot, props.model.grid.timeSlotHeightPx]"
            class="reservation-schedule__row-line"
            :style="getRowLineStyle(slotIndex)"
          />
          <span
            v-for="(column, columnIndex) in props.model.columns"
            :key="column.id"
            v-memo="[column, props.model.grid.tableColumnWidthPx]"
            class="reservation-schedule__column-line"
            :style="getColumnLineStyle(columnIndex)"
          />
          <span
            v-if="props.currentTime"
            class="reservation-schedule__current-time-label"
            :style="currentTimeLabelStyle"
          >
            {{ props.currentTime.label }}
          </span>
          <span
            v-if="props.currentTime"
            class="reservation-schedule__current-time"
            :style="currentTimeLineStyle"
          />
          <div
            v-if="selectionView"
            class="reservation-schedule__selection"
            :style="selectionView.style"
          >
            <span class="reservation-schedule__selection-label">
              {{ selectionView.label }}
            </span>
            <AppButton
              v-if="props.selection"
              class="reservation-schedule__selection-action"
              size="xs"
              @click.stop="handleCreateReservation"
              @pointerdown.stop
            >
              Создать
            </AppButton>
          </div>

          <AppEventCard
            v-for="event in props.model.events"
            :key="event.id"
            v-memo="[event, props.model.grid.tableColumnWidthPx]"
            :badge="event.badge"
            :badge-appearance="event.badgeAppearance"
            class="reservation-schedule__event"
            :event-number="event.eventNumber"
            :guest-name="event.guestName"
            :is-invalid-range="event.isInvalidRange"
            :people-count="event.peopleCount"
            :phone="event.phone"
            reveal-on-hover
            :show-badge="event.showBadge"
            :show-event-number="event.showEventNumber"
            :show-phone="event.showPhone"
            :show-time="event.showTime"
            :show-title="event.showTitle"
            :style="getEventStyle(event)"
            tabindex="0"
            :time="event.time"
            :title="event.title"
            :type="event.type"
            :aria-label="getEventAriaLabel(event)"
          />
        </div>
      </div>
    </div>

    <div
      aria-label="Горизонтальная прокрутка расписания"
      :aria-valuemax="scrollbarAriaValueMax"
      aria-valuemin="0"
      :aria-valuenow="scrollbarAriaValueNow"
      class="reservation-schedule__scrollbar"
      :class="{ 'reservation-schedule__scrollbar--disabled': !hasScrollableContent }"
      role="scrollbar"
      tabindex="0"
      @keydown="handleScrollbarKeydown"
    >
      <div
        ref="scrollbarTrackRef"
        class="reservation-schedule__scrollbar-track"
        @pointerdown="handleScrollbarTrackPointerDown"
      >
        <span
          ref="scrollbarThumbRef"
          class="reservation-schedule__scrollbar-thumb"
          :style="scrollbarThumbStyle"
          @pointercancel="handleScrollbarThumbPointerUp"
          @pointerdown.stop="handleScrollbarThumbPointerDown"
          @pointermove="handleScrollbarThumbPointerMove"
          @pointerup="handleScrollbarThumbPointerUp"
        />
      </div>
    </div>

    <AppScaleControl
      v-if="props.showScaleControl"
      class="reservation-schedule__scale"
      :decrease-disabled="props.decreaseScaleDisabled"
      :increase-disabled="props.increaseScaleDisabled"
      label="Размер"
      @decrease="handleDecreaseScale"
      @increase="handleIncreaseScale"
    />
  </section>
</template>

<style scoped lang="scss">
@import './styles/styles.scss';
</style>
