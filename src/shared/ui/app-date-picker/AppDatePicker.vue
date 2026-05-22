<script setup lang="ts">
import type { AppDatePickerEmits, AppDatePickerProps } from './appDatePicker.types'
import { computed, useAttrs } from 'vue'

defineOptions({
  name: 'AppDatePicker',
  inheritAttrs: false,
})

const props = withDefaults(defineProps<AppDatePickerProps>(), {
  appearance: 'neutral',
  disabled: false,
  type: 'button',
})

const emit = defineEmits<AppDatePickerEmits>()

const attrs = useAttrs()

const buttonAttrs = computed<Record<string, unknown>>(() => {
  const { class: _class, ...restAttrs } = attrs

  return restAttrs
})

const buttonAppearanceClass = computed<string>(() => `app-date-picker--${props.appearance}`)

const handleClick = (): void => {
  emit('select')
}
</script>

<template>
  <button
    class="app-date-picker"
    :class="[buttonAppearanceClass, attrs.class]"
    :disabled="props.disabled"
    :type="props.type"
    v-bind="buttonAttrs"
    @click="handleClick"
  >
    <span class="app-date-picker__date">
      {{ props.date }}
    </span>
    <span class="app-date-picker__weekday">
      {{ props.weekday }}
    </span>
  </button>
</template>

<style scoped lang="scss">
@import './styles/styles.scss';
</style>
