<script setup lang="ts">
import type { ReservationScheduleProps } from '../model/reservationSchedule.types'
import { computed } from 'vue'
import { AppEventCard } from '@/shared/ui'

defineOptions({
  name: 'ReservationSchedule',
})

const props = defineProps<ReservationScheduleProps>()

const scheduleGridStyle = computed<Record<string, string>>(() => {
  return {
    'gridTemplateColumns': props.model.grid.gridTemplateColumns,
    'gridTemplateRows': props.model.grid.gridTemplateRows,
    'minHeight': `${props.model.grid.minHeightPx}px`,
    '--schedule-time-axis-width': `${props.model.grid.timeAxisWidthPx}px`,
    'width': `${props.model.grid.widthPx}px`,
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

const currentTimeStyle = computed<Record<string, string>>(() => ({
  top: `${props.model.currentTimeOffsetPx ?? 0}px`,
}))
</script>

<template>
  <section class="reservation-schedule">
    <div class="reservation-schedule__viewport">
      <div
        class="reservation-schedule__grid"
        :style="scheduleGridStyle"
      >
        <div class="reservation-schedule__corner" />

        <div
          v-for="(column, columnIndex) in props.model.columns"
          :key="column.id"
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
          class="reservation-schedule__time-cell"
          :style="getTimeCellStyle(slotIndex)"
        >
          {{ timeSlot.label }}
        </div>

        <div class="reservation-schedule__canvas">
          <span
            v-for="(timeSlot, slotIndex) in props.model.timeSlots"
            :key="timeSlot.id"
            class="reservation-schedule__row-line"
            :style="getRowLineStyle(slotIndex)"
          />
          <span
            v-for="(column, columnIndex) in props.model.columns"
            :key="column.id"
            class="reservation-schedule__column-line"
            :style="getColumnLineStyle(columnIndex)"
          />
          <span
            v-if="props.model.currentTimeOffsetPx !== undefined"
            class="reservation-schedule__current-time"
            :style="currentTimeStyle"
          />

          <AppEventCard
            v-for="event in props.model.events"
            :key="event.id"
            :badge="event.badge"
            :badge-appearance="event.badgeAppearance"
            class="reservation-schedule__event"
            :event-number="event.eventNumber"
            :guest-name="event.guestName"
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
  </section>
</template>

<style scoped lang="scss">
@import './styles/styles.scss';
</style>
