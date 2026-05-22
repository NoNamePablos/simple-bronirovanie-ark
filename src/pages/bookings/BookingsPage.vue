<script setup lang="ts">
import { DateSwitcher } from '@/features/date-switcher'
import { ZoneFilter } from '@/features/zone-filter'
import { AppButton, AppIcon } from '@/shared/ui'
import { AppHeader } from '@/widgets/app-header'
import { ReservationSchedule } from '@/widgets/reservation-schedule'
import { BookingsPageSkeleton } from './ui'
import { useBookingsPage } from './useBookingsPage'

defineOptions({
  name: 'BookingsPage',
})

const {
  createReservationFromSelection,
  currentTheme,
  dates,
  decreaseScheduleScale,
  isError,
  isLoading,
  errorMessage,
  hasVisibleColumns,
  increaseScheduleScale,
  isSuccess,
  isSearchEmpty,
  restaurantName,
  scheduleCurrentTime,
  scheduleModel,
  scheduleSelection,
  scheduleScaleDecreaseDisabled,
  scheduleScaleIncreaseDisabled,
  searchValue,
  selectDate,
  selectedDateId,
  selectedZoneIds,
  toggleTheme,
  toggleZone,
  updateScheduleSelection,
  updateSearch,
  zones,
} = useBookingsPage()
</script>

<template>
  <main class="bookings-page">
    <AppHeader
      :restaurant-name="restaurantName"
      :search-value="searchValue"
      :theme="currentTheme"
      @toggle-theme="toggleTheme"
      @update-search="updateSearch"
    />

    <section class="bookings-page__content">
      <div class="bookings-page__filters">
        <h1 class="bookings-page__title">
          Бронирования
        </h1>

        <BookingsPageSkeleton
          v-if="isLoading"
        />

        <p
          v-else-if="isError"
          class="bookings-page__error"
          role="alert"
        >
          {{ errorMessage ?? 'Не удалось загрузить расписание' }}
        </p>

        <template v-else>
          <p class="bookings-page__label">
            Дата
          </p>
          <DateSwitcher
            class="bookings-page__control"
            :dates="dates"
            :selected-date-id="selectedDateId"
            @select="selectDate"
          />

          <p class="bookings-page__label">
            Отображаемые зоны
          </p>
          <ZoneFilter
            class="bookings-page__control"
            :selected-zone-ids="selectedZoneIds"
            :zones="zones"
            @toggle="toggleZone"
          />
        </template>
      </div>

      <div
        v-if="isSuccess && hasVisibleColumns"
        class="bookings-page__schedule-shell"
      >
        <ReservationSchedule
          class="bookings-page__schedule"
          :current-time="scheduleCurrentTime"
          :decrease-scale-disabled="scheduleScaleDecreaseDisabled"
          :increase-scale-disabled="scheduleScaleIncreaseDisabled"
          :model="scheduleModel"
          :selection="scheduleSelection"
          show-scale-control
          @create-reservation="createReservationFromSelection"
          @decrease-scale="decreaseScheduleScale"
          @increase-scale="increaseScheduleScale"
          @update-selection="updateScheduleSelection"
        />

        <div
          v-if="isSearchEmpty"
          class="bookings-page__empty bookings-page__empty--search"
          role="status"
        >
          <span class="bookings-page__empty-icon">
            <AppIcon
              name="search"
              size="s"
            />
          </span>
          <span class="bookings-page__empty-body">
            <span class="bookings-page__empty-title">
              Ничего не найдено
            </span>
            <span class="bookings-page__empty-query">
              {{ searchValue }}
            </span>
            <AppButton
              class="bookings-page__empty-action"
              size="xs"
              @click="updateSearch('')"
            >
              Сбросить
            </AppButton>
          </span>
        </div>
      </div>

      <p
        v-else-if="isSuccess"
        class="bookings-page__empty"
      >
        Выберите зоны для отображения расписания
      </p>
    </section>
  </main>
</template>

<style scoped lang="scss">
@import './styles/styles.scss';
</style>
