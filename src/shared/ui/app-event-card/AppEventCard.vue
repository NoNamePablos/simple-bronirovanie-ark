<script setup lang="ts">
import type { AppEventCardProps } from './appEventCard.types'
import { computed, useAttrs } from 'vue'
import { AppBadge } from '@/shared/ui/app-badge'
import { AppIcon } from '@/shared/ui/app-icon'

defineOptions({
  name: 'AppEventCard',
  inheritAttrs: false,
})

const props = withDefaults(defineProps<AppEventCardProps>(), {
  badge: undefined,
  badgeAppearance: 'neutral',
  eventNumber: undefined,
  guestName: undefined,
  isInvalidRange: false,
  peopleCount: undefined,
  phone: undefined,
  revealOnHover: false,
  showBadge: true,
  showEventNumber: true,
  showPhone: true,
  showTime: true,
  showTitle: true,
  type: 'order',
})

const attrs = useAttrs()

const cardAttrs = computed<Record<string, unknown>>(() => {
  const { class: _class, ...restAttrs } = attrs

  return restAttrs
})

const cardModifierClasses = computed<string[]>(() => {
  const classes = [`app-event-card--${props.type}`]

  if (props.revealOnHover) {
    classes.push('app-event-card--revealable')
  }

  if (props.isInvalidRange) {
    classes.push('app-event-card--invalid-range')
  }

  return classes
})

const hasHiddenPhone = computed<boolean>(() => Boolean(props.phone) && !props.showPhone)

const hasHiddenTime = computed<boolean>(() => !props.showTime)

const showBadgeCompactHint = computed<boolean>(() => {
  return props.revealOnHover && props.showBadge && !props.showPhone && (hasHiddenPhone.value || hasHiddenTime.value)
})

const showPhoneCompactHint = computed<boolean>(() => {
  return props.revealOnHover && props.showPhone && hasHiddenTime.value
})

const getCompactVisibilityClass = (isVisible: boolean): string => {
  return isVisible ? '' : 'app-event-card__reveal-line'
}
</script>

<template>
  <article
    class="app-event-card"
    :class="[cardModifierClasses, attrs.class]"
    v-bind="cardAttrs"
  >
    <span class="app-event-card__border" />

    <div class="app-event-card__content">
      <p
        v-if="props.eventNumber && (props.showEventNumber || props.revealOnHover)"
        class="app-event-card__number"
        :class="getCompactVisibilityClass(props.showEventNumber)"
      >
        {{ props.eventNumber }}
      </p>

      <p
        v-if="props.showTitle || props.revealOnHover"
        class="app-event-card__title"
        :class="getCompactVisibilityClass(props.showTitle)"
      >
        <template v-if="props.guestName">
          <span class="app-event-card__title-name">{{ props.guestName }};</span>
          <span
            v-if="props.peopleCount"
            class="app-event-card__title-count"
          >
            {{ props.peopleCount }}
          </span>
        </template>
        <template v-else>
          {{ props.title }}
        </template>
      </p>

      <div
        v-if="props.badge && (props.showBadge || props.revealOnHover)"
        class="app-event-card__badge-line"
        :class="getCompactVisibilityClass(props.showBadge)"
      >
        <AppBadge
          :appearance="props.badgeAppearance"
          class="app-event-card__badge"
        >
          {{ props.badge }}
        </AppBadge>
        <span
          v-if="showBadgeCompactHint"
          class="app-event-card__compact-hint"
        >
          ...
        </span>
      </div>

      <div
        v-if="props.phone && (props.showPhone || props.revealOnHover)"
        class="app-event-card__phone"
        :class="getCompactVisibilityClass(props.showPhone)"
      >
        <AppIcon
          class="app-event-card__phone-icon"
          name="phone"
          size="xs"
        />
        <span class="app-event-card__text">{{ props.phone }}</span>
        <span
          v-if="showPhoneCompactHint"
          class="app-event-card__compact-hint app-event-card__compact-hint--phone"
        >
          ...
        </span>
      </div>

      <p
        v-if="props.showTime || props.revealOnHover"
        class="app-event-card__time"
        :class="getCompactVisibilityClass(props.showTime)"
      >
        {{ props.time }}
      </p>
    </div>
  </article>
</template>

<style scoped lang="scss">
@import './styles/styles.scss';
</style>
