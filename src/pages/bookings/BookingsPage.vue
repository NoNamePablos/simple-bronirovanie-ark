<script setup lang="ts">
import { DateSwitcher } from '@/features/date-switcher'
import { ZoneFilter } from '@/features/zone-filter'
import { AppHeader } from '@/widgets/app-header'
import { ReservationSchedule } from '@/widgets/reservation-schedule'
import { useBookingsPage } from './useBookingsPage'

defineOptions({
  name: 'BookingsPage',
})

const {
  currentTimeOffsetPx,
  dates,
  decreaseScale,
  errorMessage,
  increaseScale,
  isError,
  isLoading,
  restaurantName,
  scaleLabel,
  scheduleColumns,
  scheduleEvents,
  searchValue,
  selectDate,
  selectedDateId,
  selectedZoneIds,
  timeSlots,
  toggleZone,
  updateSearch,
  zones,
} = useBookingsPage()
</script>

<template>
  <main class="min-h-screen bg-app-bg px-4 py-4 sm:px-6">
    <section class="mx-auto flex min-h-[calc(100vh-32px)] max-w-[1440px] flex-col gap-4">
      <AppHeader
        :restaurant-name="restaurantName"
        :search-value="searchValue"
        title="Расписание бронирований"
        @update-search="updateSearch"
      />

      <div class="flex flex-wrap items-center justify-between gap-3">
        <DateSwitcher
          :dates="dates"
          :selected-date-id="selectedDateId"
          @select="selectDate"
        />

        <ZoneFilter
          :selected-zone-ids="selectedZoneIds"
          :zones="zones"
          @toggle="toggleZone"
        />
      </div>

      <p
        v-if="isLoading"
        class="text-xs text-text-muted"
      >
        Загружаем расписание...
      </p>

      <p
        v-if="isError"
        class="text-xs text-event-warning"
        role="alert"
      >
        {{ errorMessage ?? 'Не удалось загрузить расписание' }}
      </p>

      <ReservationSchedule
        :columns="scheduleColumns"
        :current-time-offset-px="currentTimeOffsetPx"
        :events="scheduleEvents"
        :scale-label="scaleLabel"
        :time-slots="timeSlots"
        @decrease-scale="decreaseScale"
        @increase-scale="increaseScale"
      />
    </section>
  </main>
</template>
