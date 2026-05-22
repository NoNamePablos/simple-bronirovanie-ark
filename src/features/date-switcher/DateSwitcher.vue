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
  <div class="flex flex-wrap gap-2">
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
