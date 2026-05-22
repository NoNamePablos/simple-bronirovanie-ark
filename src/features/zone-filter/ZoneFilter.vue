<script setup lang="ts">
import type { ZoneFilterEmits, ZoneFilterProps } from './zoneFilter.types'
import { AppButton } from '@/shared/ui'

defineOptions({
  name: 'ZoneFilter',
})

const props = defineProps<ZoneFilterProps>()

const emit = defineEmits<ZoneFilterEmits>()

const getZoneLabel = (label: string): string => label.replace('Этаж', 'этаж')

const handleToggle = (id: string): void => {
  emit('toggle', id)
}
</script>

<template>
  <div class="zone-filter">
    <AppButton
      v-for="zone in props.zones"
      :key="zone.id"
      :appearance="props.selectedZoneIds.includes(zone.id) ? 'primary' : 'neutral'"
      size="xs"
      @click="handleToggle(zone.id)"
    >
      {{ getZoneLabel(zone.label) }}
    </AppButton>
  </div>
</template>

<style scoped lang="scss">
@import './styles/styles.scss';
</style>
