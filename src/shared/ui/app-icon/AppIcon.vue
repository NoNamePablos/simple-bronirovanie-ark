<script setup lang="ts">
import type { AppIconName, AppIconSize } from './appIcon.types'
import { computed, useAttrs } from 'vue'
import { APP_ICON_SVG } from './appIcon.constants'

interface Props {
  ariaLabel?: string
  name: AppIconName
  size?: AppIconSize
}

defineOptions({
  name: 'AppIcon',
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

const iconSizeClass = computed<string>(() => `app-icon--${props.size}`)
</script>

<template>
  <span
    :aria-hidden="props.ariaLabel ? undefined : true"
    :aria-label="props.ariaLabel"
    class="app-icon"
    :class="[iconSizeClass, attrs.class]"
    :role="props.ariaLabel ? 'img' : undefined"
    v-bind="iconAttrs"
    v-html="iconSvg"
  />
</template>

<style scoped lang="scss">
@import './styles/styles.scss';
</style>
