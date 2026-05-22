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
  <section class="app-scale-control">
    <p class="app-scale-control__title">
      {{ props.label }}
    </p>

    <div class="app-scale-control__actions">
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

<style scoped lang="scss">
@import './styles/styles.scss';
</style>
