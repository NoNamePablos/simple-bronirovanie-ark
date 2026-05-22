<script setup lang="ts">
import type { AppBadgeProps } from './appBadge.types'
import { computed, useAttrs } from 'vue'

defineOptions({
  name: 'AppBadge',
  inheritAttrs: false,
})

const props = withDefaults(defineProps<AppBadgeProps>(), {
  appearance: 'neutral',
})

const attrs = useAttrs()

const badgeAttrs = computed<Record<string, unknown>>(() => {
  const { class: _class, ...restAttrs } = attrs

  return restAttrs
})

const badgeAppearanceClass = computed<string>(() => `app-badge--${props.appearance}`)
</script>

<template>
  <span
    class="app-badge"
    :class="[badgeAppearanceClass, attrs.class]"
    v-bind="badgeAttrs"
  >
    <slot />
  </span>
</template>

<style scoped lang="scss">
@import './styles/styles.scss';
</style>
