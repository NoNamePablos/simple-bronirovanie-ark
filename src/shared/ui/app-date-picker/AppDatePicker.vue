<script setup lang="ts">
import type { ClassValue } from 'clsx'
import type { AppDatePickerEmits, AppDatePickerProps } from './appDatePicker.types'
import { computed, useAttrs } from 'vue'
import { cn } from '@/shared/lib/class-names'
import { appDatePickerVariants } from './appDatePicker.constants'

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

const buttonClass = computed<string>(() => cn(
  appDatePickerVariants({ appearance: props.appearance }),
  attrs.class as ClassValue,
))

const handleClick = (): void => {
  emit('select')
}
</script>

<template>
  <button
    :class="buttonClass"
    :disabled="props.disabled"
    :type="props.type"
    v-bind="buttonAttrs"
    @click="handleClick"
  >
    <span class="text-[11px] leading-[14px] font-semibold">
      {{ props.date }}
    </span>
    <span class="text-[11px] leading-[14px] font-normal">
      {{ props.weekday }}
    </span>
  </button>
</template>
