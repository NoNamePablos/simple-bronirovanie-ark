<script setup lang="ts">
import type { AppScaleControlEmits, AppScaleControlProps } from './appScaleControl.types'
import { AppButton } from '@/shared/ui/app-button'

defineOptions({
  name: 'AppScaleControl',
})

const props = withDefaults(defineProps<AppScaleControlProps>(), {
  decreaseDisabled: false,
  increaseDisabled: false,
  label: 'Масштаб',
})

const emit = defineEmits<AppScaleControlEmits>()

const handleDecrease = (): void => {
  emit('decrease')
}

const handleIncrease = (): void => {
  emit('increase')
}
</script>

<template>
  <section class="inline-flex w-[89px] flex-col items-center rounded-[8px] border border-grid-line bg-[#222222] p-2">
    <p class="text-[13px] leading-4 font-semibold text-app-text">
      {{ props.label }}
    </p>

    <div class="mt-1 flex gap-1">
      <AppButton
        aria-label="Уменьшить масштаб"
        :disabled="props.decreaseDisabled"
        icon="minus"
        icon-button
        size="xs"
        @click="handleDecrease"
      />
      <AppButton
        aria-label="Увеличить масштаб"
        :disabled="props.increaseDisabled"
        icon="plus"
        icon-button
        size="xs"
        @click="handleIncrease"
      />
    </div>
  </section>
</template>
