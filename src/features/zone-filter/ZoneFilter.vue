<script setup lang="ts">
import type { ZoneFilterEmits, ZoneFilterProps } from './zoneFilter.types'
import { AppButton } from '@/shared/ui'

defineOptions({
  name: 'ZoneFilter',
})

const props = defineProps<ZoneFilterProps>()

const emit = defineEmits<ZoneFilterEmits>()

const handleToggle = (id: string): void => {
  emit('toggle', id)
}
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <AppButton
      v-for="zone in props.zones"
      :key="zone.id"
      :appearance="props.selectedZoneIds.includes(zone.id) ? 'primary' : 'neutral'"
      size="s"
      @click="handleToggle(zone.id)"
    >
      {{ zone.label }}
    </AppButton>
  </div>
</template>
