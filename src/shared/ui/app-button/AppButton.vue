<script setup lang="ts">
import type { ClassValue } from 'clsx'
import type { AppButtonProps } from './appButton.types'
import { computed, useAttrs } from 'vue'
import { cn } from '@/shared/lib/class-names'
import { AppIcon } from '@/shared/ui/app-icon'
import { APP_BUTTON_ICON_SIZE, appButtonVariants, appIconButtonVariants } from './appButton.constants'

defineOptions({
  name: 'AppButton',
  inheritAttrs: false,
})

const props = withDefaults(defineProps<AppButtonProps>(), {
  ariaLabel: undefined,
  appearance: 'neutral',
  disabled: false,
  icon: undefined,
  iconButton: false,
  loading: false,
  size: 'm',
  type: 'button',
})

const attrs = useAttrs()

const buttonAttrs = computed<Record<string, unknown>>(() => {
  const { class: _class, ...restAttrs } = attrs

  return restAttrs
})

const buttonClass = computed<string>(() => cn(
  appButtonVariants({
    appearance: props.appearance,
    iconButton: props.iconButton,
    size: props.size,
  }),
  props.iconButton && appIconButtonVariants({ size: props.size }),
  attrs.class as ClassValue,
))
</script>

<template>
  <button
    :aria-label="props.iconButton ? props.ariaLabel : undefined"
    :aria-busy="props.loading"
    :class="buttonClass"
    :disabled="props.disabled || props.loading"
    :type="props.type"
    v-bind="buttonAttrs"
  >
    <AppIcon
      v-if="props.icon && !props.loading"
      :name="props.icon"
      :size="APP_BUTTON_ICON_SIZE[props.size]"
    />

    <span
      v-if="props.loading"
      aria-hidden="true"
      class="app-button-loader"
    />

    <span
      v-if="!props.iconButton"
      class="min-w-0 truncate"
    >
      <slot />
    </span>
  </button>
</template>

<style scoped lang="scss">
.app-button-loader {
  width: 1em;
  height: 1em;
  border: 1.5px solid currentcolor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: app-button-loader-spin 0.7s linear infinite;
}

@keyframes app-button-loader-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
