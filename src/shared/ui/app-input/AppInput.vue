<script setup lang="ts">
import type { ClassValue } from 'clsx'
import type { AppInputEmits, AppInputProps } from './appInput.types'
import { computed, useAttrs } from 'vue'
import { cn } from '@/shared/lib/class-names'
import { AppIcon } from '@/shared/ui/app-icon'
import { APP_INPUT_ICON_CLASS, appInputControlVariants, appInputRootVariants } from './appInput.constants'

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

const inputAttrs = computed<Record<string, unknown>>(() => {
  const { class: _class, ...restAttrs } = attrs

  return restAttrs
})

const rootClass = computed<string>(() => cn(
  appInputRootVariants({ size: props.size }),
  attrs.class as ClassValue,
))

const controlClass = computed<string>(() => appInputControlVariants({ size: props.size }))

const handleInput = (event: Event): void => {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}
</script>

<template>
  <label :class="rootClass">
    <AppIcon
      v-if="props.icon"
      class="text-text-muted"
      :class="APP_INPUT_ICON_CLASS[props.size]"
      :name="props.icon"
      size="m"
    />

    <input
      :aria-label="props.ariaLabel"
      :class="controlClass"
      :disabled="props.disabled"
      :placeholder="props.placeholder"
      :type="props.type"
      :value="props.modelValue"
      v-bind="inputAttrs"
      @input="handleInput"
    >
  </label>
</template>
