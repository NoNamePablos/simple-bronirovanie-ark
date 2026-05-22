<script setup lang="ts">
import type { DateSwitcherEmits, DateSwitcherProps } from './dateSwitcher.types'
import { AppDatePicker } from '@/shared/ui'

defineOptions({
  name: 'DateSwitcher',
})

const props = defineProps<DateSwitcherProps>()

const emit = defineEmits<DateSwitcherEmits>()

const handleSelect = (id: string): void => {
  emit('select', id)
}
</script>

<template>
  <div class="date-switcher">
    <AppDatePicker
      v-for="date in props.dates"
      :key="date.id"
      :appearance="date.id === props.selectedDateId ? 'primary' : 'neutral'"
      :date="date.date"
      :weekday="date.weekday"
      @select="handleSelect(date.id)"
    />
  </div>
</template>

<style scoped lang="scss">
@import './styles/styles.scss';
</style>
