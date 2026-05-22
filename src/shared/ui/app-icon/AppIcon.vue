<script setup lang="ts">
import type { ClassValue } from 'clsx'
import type { AppIconName, AppIconSize } from './appIcon.types'
import { computed, useAttrs } from 'vue'
import { cn } from '@/shared/lib/class-names'
import { APP_ICON_SVG, appIconVariants } from './appIcon.constants'

interface Props {
  ariaLabel?: string
  name: AppIconName
  size?: AppIconSize
}

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<Props>(), {
  ariaLabel: undefined,
  size: 's',
})

const attrs = useAttrs()

const iconSvg = computed<string>(() => APP_ICON_SVG[props.name])

const iconAttrs = computed<Record<string, unknown>>(() => {
  const { class: _class, ...restAttrs } = attrs

  return restAttrs
})

const iconClass = computed<string>(() => cn(
  appIconVariants({ size: props.size }),
  attrs.class as ClassValue,
))
</script>

<template>
  <span
    :aria-hidden="props.ariaLabel ? undefined : true"
    :aria-label="props.ariaLabel"
    :class="iconClass"
    :role="props.ariaLabel ? 'img' : undefined"
    v-bind="iconAttrs"
    v-html="iconSvg"
  />
</template>

<style scoped lang="scss">
.inline-block {
  :deep(svg) {
    display: block;
    width: 100%;
    height: 100%;
  }
}
</style>
