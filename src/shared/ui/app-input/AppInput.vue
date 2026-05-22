<script setup lang="ts">
import type { AppInputEmits, AppInputProps } from './appInput.types'
import { computed, useAttrs } from 'vue'
import { AppIcon } from '@/shared/ui/app-icon'
import { APP_INPUT_ICON_CLASS } from './appInput.constants'

defineOptions({
  name: 'AppInput',
  inheritAttrs: false,
})

const props = withDefaults(defineProps<AppInputProps>(), {
  ariaLabel: undefined,
  disabled: false,
  icon: 'search',
  modelValue: '',
  placeholder: undefined,
  size: 'm',
  type: 'text',
})

const emit = defineEmits<AppInputEmits>()

const attrs = useAttrs()

const rootAttrs = computed<Record<string, unknown>>(() => {
  const { class: _class, ...restAttrs } = attrs

  return restAttrs
})

const inputSizeClass = computed<string>(() => `app-input--size-${props.size}`)

const handleInput = (event: Event): void => {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}
</script>

<template>
  <label
    class="app-input"
    :class="[inputSizeClass, attrs.class]"
  >
    <AppIcon
      v-if="props.icon"
      class="app-input__icon"
      :name="props.icon"
      :size="APP_INPUT_ICON_CLASS[props.size]"
    />

    <input
      :aria-label="props.ariaLabel"
      class="app-input__control"
      :disabled="props.disabled"
      :placeholder="props.placeholder"
      :type="props.type"
      :value="props.modelValue"
      v-bind="rootAttrs"
      @input="handleInput"
    >
  </label>
</template>

<style scoped lang="scss">
@import './styles/styles.scss';
</style>
