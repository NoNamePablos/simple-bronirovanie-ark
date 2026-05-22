<script setup lang="ts">
import type { ClassValue } from 'clsx'
import type { AppBadgeProps } from './appBadge.types'
import { computed, useAttrs } from 'vue'
import { cn } from '@/shared/lib/class-names'
import { appBadgeVariants } from './appBadge.constants'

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

const badgeClass = computed<string>(() => cn(
  appBadgeVariants({ appearance: props.appearance }),
  attrs.class as ClassValue,
))
</script>

<template>
  <span
    :class="badgeClass"
    v-bind="badgeAttrs"
  >
    <slot />
  </span>
</template>
