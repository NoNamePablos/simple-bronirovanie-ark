<script setup lang="ts">
import type {
  ReservationScheduleEmits,
  ReservationScheduleEvent,
  ReservationScheduleProps,
} from '../model/reservationSchedule.types'
import { computed } from 'vue'
import { DESIGN_TOKENS } from '@/shared/config/designTokens'
import { AppEventCard, AppScaleControl } from '@/shared/ui'

defineOptions({
  name: 'ReservationSchedule',
})

const props = withDefaults(defineProps<ReservationScheduleProps>(), {
  scaleLabel: 'Масштаб',
})

const emit = defineEmits<ReservationScheduleEmits>()

const SCHEDULE_HEADER_HEIGHT = 48
const SCHEDULE_EVENT_GAP = 4

const columnIndexMap = computed<Map<string, number>>(() => {
  const map = new Map<string, number>()

  props.columns.forEach((column, index): void => {
    map.set(column.id, index)
  })

  return map
})

const visibleEvents = computed<ReservationScheduleEvent[]>(() => {
  return props.events.filter((event): boolean => columnIndexMap.value.has(event.tableId))
})

const scheduleGridStyle = computed<Record<string, string>>(() => {
  const columnsCount = Math.max(props.columns.length, 1)
  const rowsCount = Math.max(props.timeSlots.length, 1)
  const gridWidth = DESIGN_TOKENS.timeAxisWidth + columnsCount * DESIGN_TOKENS.tableColumnWidth
  const gridHeight = SCHEDULE_HEADER_HEIGHT + rowsCount * DESIGN_TOKENS.timeSlotHeight

  return {
    'gridTemplateColumns': `${DESIGN_TOKENS.timeAxisWidth}px repeat(${columnsCount}, ${DESIGN_TOKENS.tableColumnWidth}px)`,
    'gridTemplateRows': `${SCHEDULE_HEADER_HEIGHT}px repeat(${rowsCount}, ${DESIGN_TOKENS.timeSlotHeight}px)`,
    'minHeight': `${gridHeight}px`,
    '--schedule-time-axis-width': `${DESIGN_TOKENS.timeAxisWidth}px`,
    'width': `${gridWidth}px`,
  }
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
  top: `${slotIndex * DESIGN_TOKENS.timeSlotHeight}px`,
})

const getColumnLineStyle = (columnIndex: number): Record<string, string> => ({
  left: `${DESIGN_TOKENS.timeAxisWidth + columnIndex * DESIGN_TOKENS.tableColumnWidth}px`,
})

const getEventStyle = (event: ReservationScheduleEvent): Record<string, string> => {
  const columnIndex = columnIndexMap.value.get(event.tableId) ?? 0
  const eventLeft = DESIGN_TOKENS.timeAxisWidth + columnIndex * DESIGN_TOKENS.tableColumnWidth + SCHEDULE_EVENT_GAP
  const eventWidth = DESIGN_TOKENS.tableColumnWidth - SCHEDULE_EVENT_GAP * 2
  const eventHeight = Math.max(event.heightPx, DESIGN_TOKENS.minEventHeight)

  return {
    height: `${eventHeight}px`,
    left: `${eventLeft}px`,
    top: `${event.topPx}px`,
    width: `${eventWidth}px`,
  }
}

const currentTimeStyle = computed<Record<string, string>>(() => ({
  top: `${props.currentTimeOffsetPx ?? 0}px`,
}))

const handleDecreaseScale = (): void => {
  emit('decreaseScale')
}

const handleIncreaseScale = (): void => {
  emit('increaseScale')
}
</script>

<template>
  <section class="reservation-schedule flex min-h-[560px] flex-1 flex-col overflow-hidden rounded-card border border-grid-line bg-app-panel">
    <div class="flex items-center justify-between gap-3 border-b border-grid-line px-4 py-3">
      <div class="min-w-0">
        <p class="text-sm font-semibold text-app-text">
          Расписание
        </p>
        <p class="mt-1 truncate text-xs text-text-muted">
          Столы по горизонтали, время по вертикали
        </p>
      </div>

      <AppScaleControl
        :label="props.scaleLabel"
        @decrease="handleDecreaseScale"
        @increase="handleIncreaseScale"
      />
    </div>

    <div class="reservation-schedule__viewport">
      <div
        class="reservation-schedule__grid"
        :style="scheduleGridStyle"
      >
        <div class="reservation-schedule__corner">
          Время
        </div>

        <div
          v-for="(column, columnIndex) in props.columns"
          :key="column.id"
          class="reservation-schedule__table-header"
          :style="getTableHeaderStyle(columnIndex)"
        >
          <span class="truncate text-sm font-semibold text-app-text">
            Стол {{ column.label }}
          </span>
          <span
            v-if="column.capacity"
            class="text-[11px] leading-3 text-text-muted"
          >
            {{ column.capacity }} мест
          </span>
        </div>

        <div
          v-for="(timeSlot, slotIndex) in props.timeSlots"
          :key="timeSlot.id"
          class="reservation-schedule__time-cell"
          :style="getTimeCellStyle(slotIndex)"
        >
          {{ timeSlot.label }}
        </div>

        <div class="reservation-schedule__canvas">
          <span
            v-for="(timeSlot, slotIndex) in props.timeSlots"
            :key="timeSlot.id"
            class="reservation-schedule__row-line"
            :style="getRowLineStyle(slotIndex)"
          />
          <span
            v-for="(column, columnIndex) in props.columns"
            :key="column.id"
            class="reservation-schedule__column-line"
            :style="getColumnLineStyle(columnIndex)"
          />
          <span
            v-if="props.currentTimeOffsetPx !== undefined"
            class="reservation-schedule__current-time"
            :style="currentTimeStyle"
          />

          <AppEventCard
            v-for="event in visibleEvents"
            :key="event.id"
            :badge="event.badge"
            :badge-appearance="event.badgeAppearance"
            class="reservation-schedule__event"
            :event-number="event.eventNumber"
            :guest-name="event.guestName"
            :people-count="event.peopleCount"
            :phone="event.phone"
            :style="getEventStyle(event)"
            :time="event.time"
            :title="event.title"
            :type="event.type"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '@/app/styles/abstracts/mixins' as *;

.reservation-schedule__viewport {
  @include schedule-scrollbar;

  flex: 1;
  min-height: 0;
  overflow: auto;
}

.reservation-schedule__grid {
  position: relative;
  display: grid;
  min-width: 100%;
}

.reservation-schedule__corner {
  @include schedule-sticky-layer(5);

  top: 0;
  left: 0;
  grid-column: 1;
  grid-row: 1;
  display: flex;
  align-items: center;
  padding: 0 12px;
  border-right: 1px solid var(--color-grid-line);
  border-bottom: 1px solid var(--color-grid-line);
  color: var(--color-text-muted);
  font-size: 12px;
}

.reservation-schedule__table-header {
  position: sticky;
  top: 0;
  z-index: 4;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  padding: 0 8px;
  border-right: 1px solid var(--color-grid-line);
  border-bottom: 1px solid var(--color-grid-line);
  background: var(--color-app-bg);
}

.reservation-schedule__time-cell {
  @include schedule-sticky-layer(3);

  left: 0;
  display: flex;
  align-items: flex-start;
  padding: 8px 12px 0;
  border-right: 1px solid var(--color-grid-line);
  color: var(--color-text-muted);
  font-size: 12px;
}

.reservation-schedule__canvas {
  position: relative;
  z-index: 1;
  grid-column: 1 / -1;
  grid-row: 2 / -1;
  pointer-events: none;
}

.reservation-schedule__row-line,
.reservation-schedule__column-line,
.reservation-schedule__current-time {
  position: absolute;
  display: block;
}

.reservation-schedule__row-line {
  right: 0;
  left: var(--schedule-time-axis-width);
  height: 1px;
  background: var(--color-grid-line);
}

.reservation-schedule__column-line {
  top: 0;
  bottom: 0;
  width: 1px;
  background: var(--color-grid-line);
}

.reservation-schedule__current-time {
  right: 0;
  left: var(--schedule-time-axis-width);
  z-index: 2;
  height: 1px;
  background: var(--color-brand);
}

.reservation-schedule__event {
  position: absolute;
  z-index: 2;
  pointer-events: auto;
}
</style>
