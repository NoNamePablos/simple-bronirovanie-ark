<script setup lang="ts">
import { computed } from 'vue'
import {
  BOOKINGS_PAGE_SKELETON_COLUMNS,
  BOOKINGS_PAGE_SKELETON_DATE_WIDTHS,
  BOOKINGS_PAGE_SKELETON_EVENTS,
  BOOKINGS_PAGE_SKELETON_TIME_SLOTS,
  BOOKINGS_PAGE_SKELETON_ZONE_WIDTHS,
} from './bookingsPageSkeleton.constants'

defineOptions({
  name: 'BookingsPageSkeleton',
})

const scheduleGridStyle = computed<Record<string, string>>(() => ({
  gridTemplateColumns: `52px repeat(${BOOKINGS_PAGE_SKELETON_COLUMNS.length}, 80px)`,
  gridTemplateRows: `48px repeat(${BOOKINGS_PAGE_SKELETON_TIME_SLOTS.length}, 40px)`,
  minHeight: `${48 + BOOKINGS_PAGE_SKELETON_TIME_SLOTS.length * 40}px`,
  width: `${52 + BOOKINGS_PAGE_SKELETON_COLUMNS.length * 80}px`,
}))

const getTableHeaderStyle = (columnIndex: number): Record<string, string> => ({
  gridColumn: `${columnIndex + 2}`,
  gridRow: '1',
})

const getTimeCellStyle = (slotIndex: number): Record<string, string> => ({
  gridColumn: '1',
  gridRow: `${slotIndex + 2}`,
})

const getRowLineStyle = (slotIndex: number): Record<string, string> => ({
  top: `${slotIndex * 40}px`,
})

const getColumnLineStyle = (columnIndex: number): Record<string, string> => ({
  left: `${52 + columnIndex * 80}px`,
})

const getSkeletonBlockWidthStyle = (widthPx: number): Record<string, string> => ({
  width: `${widthPx}px`,
})
</script>

<template>
  <div
    aria-hidden="true"
    class="bookings-page-skeleton"
  >
    <p class="bookings-page-skeleton__label">
      Дата
    </p>

    <div class="bookings-page-skeleton__controls">
      <span
        v-for="dateWidth in BOOKINGS_PAGE_SKELETON_DATE_WIDTHS"
        :key="dateWidth"
        class="bookings-page-skeleton__block bookings-page-skeleton__date-block"
        :style="getSkeletonBlockWidthStyle(dateWidth)"
      />
    </div>

    <p class="bookings-page-skeleton__label">
      Отображаемые зоны
    </p>

    <div class="bookings-page-skeleton__controls">
      <span
        v-for="zoneWidth in BOOKINGS_PAGE_SKELETON_ZONE_WIDTHS"
        :key="zoneWidth"
        class="bookings-page-skeleton__block bookings-page-skeleton__zone-block"
        :style="getSkeletonBlockWidthStyle(zoneWidth)"
      />
    </div>

    <section class="bookings-page-skeleton__schedule">
      <div class="bookings-page-skeleton__viewport">
        <div
          class="bookings-page-skeleton__grid"
          :style="scheduleGridStyle"
        >
          <div class="bookings-page-skeleton__corner" />

          <div
            v-for="(column, columnIndex) in BOOKINGS_PAGE_SKELETON_COLUMNS"
            :key="column"
            class="bookings-page-skeleton__table-header"
            :style="getTableHeaderStyle(columnIndex)"
          >
            <span class="bookings-page-skeleton__block bookings-page-skeleton__table-name" />
            <span class="bookings-page-skeleton__block bookings-page-skeleton__table-zone" />
          </div>

          <div
            v-for="(timeSlot, slotIndex) in BOOKINGS_PAGE_SKELETON_TIME_SLOTS"
            :key="timeSlot"
            class="bookings-page-skeleton__time-cell"
            :style="getTimeCellStyle(slotIndex)"
          >
            {{ timeSlot }}
          </div>

          <div class="bookings-page-skeleton__canvas">
            <span
              v-for="(timeSlot, slotIndex) in BOOKINGS_PAGE_SKELETON_TIME_SLOTS"
              :key="timeSlot"
              class="bookings-page-skeleton__row-line"
              :style="getRowLineStyle(slotIndex)"
            />
            <span
              v-for="(column, columnIndex) in BOOKINGS_PAGE_SKELETON_COLUMNS"
              :key="column"
              class="bookings-page-skeleton__column-line"
              :style="getColumnLineStyle(columnIndex)"
            />

            <span
              v-for="event in BOOKINGS_PAGE_SKELETON_EVENTS"
              :key="event.id"
              class="bookings-page-skeleton__event"
              :class="event.className"
              :style="event.style"
            >
              <span class="bookings-page-skeleton__event-line bookings-page-skeleton__event-line--title" />
              <span class="bookings-page-skeleton__event-line bookings-page-skeleton__event-line--badge" />
              <span class="bookings-page-skeleton__event-line bookings-page-skeleton__event-line--time" />
            </span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
@import './styles/styles.scss';
</style>
