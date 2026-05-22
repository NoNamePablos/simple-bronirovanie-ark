<script setup lang="ts">
import type { AppButtonProps } from './appButton.types'
import { computed, useAttrs } from 'vue'
import { AppIcon } from '@/shared/ui/app-icon'
import { APP_BUTTON_ICON_SIZE } from './appButton.constants'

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

const buttonModifierClasses = computed<string[]>(() => {
  const classes = [
    `app-button--${props.appearance}`,
    `app-button--size-${props.size}`,
  ]

  if (props.iconButton) {
    classes.push('app-button--icon-only')
  }

  return classes
})
</script>

<template>
  <button
    :aria-label="props.iconButton ? props.ariaLabel : undefined"
    :aria-busy="props.loading"
    class="app-button"
    :class="[buttonModifierClasses, attrs.class]"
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
      class="app-button__loader"
    />

    <span
      v-if="!props.iconButton"
      class="app-button__label"
    >
      <slot />
    </span>
  </button>
</template>

<style scoped lang="scss">
@import './styles/styles.scss';
</style>
