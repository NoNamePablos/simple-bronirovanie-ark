<script setup lang="ts">
import type { ClassValue } from 'clsx'
import type { AppEventCardProps } from './appEventCard.types'
import { computed, useAttrs } from 'vue'
import { cn } from '@/shared/lib/class-names'
import { AppBadge } from '@/shared/ui/app-badge'
import { AppIcon } from '@/shared/ui/app-icon'
import { appEventCardBorderVariants, appEventCardVariants } from './appEventCard.constants'

defineOptions({
  name: 'AppEventCard',
  inheritAttrs: false,
})

const props = withDefaults(defineProps<AppEventCardProps>(), {
  badge: undefined,
  badgeAppearance: 'neutral',
  eventNumber: undefined,
  guestName: undefined,
  peopleCount: undefined,
  phone: undefined,
  type: 'order',
})

const attrs = useAttrs()

const cardAttrs = computed<Record<string, unknown>>(() => {
  const { class: _class, ...restAttrs } = attrs

  return restAttrs
})

const cardClass = computed<string>(() => cn(
  appEventCardVariants({ type: props.type }),
  attrs.class as ClassValue,
))

const borderClass = computed<string>(() => appEventCardBorderVariants({ type: props.type }))

const guestLine = computed<string | null>(() => {
  if (!props.guestName)
    return null

  return props.peopleCount ? `${props.guestName}; ${props.peopleCount}` : props.guestName
})
</script>

<template>
  <article
    :class="cardClass"
    v-bind="cardAttrs"
  >
    <span :class="borderClass" />

    <div class="flex min-w-0 flex-1 flex-col px-1 py-0.5">
      <p
        v-if="props.eventNumber"
        class="truncate text-[8px] leading-2 font-normal"
      >
        {{ props.eventNumber }}
      </p>

      <p class="truncate text-[11px] leading-[14px] font-semibold">
        {{ guestLine ?? props.title }}
      </p>

      <AppBadge
        v-if="props.badge"
        :appearance="props.badgeAppearance"
        class="mt-0.5 w-fit max-w-full"
      >
        {{ props.badge }}
      </AppBadge>

      <div
        v-if="props.phone"
        class="mt-0.5 flex items-center text-[11px] leading-[14px] font-normal"
      >
        <AppIcon
          class="mr-0.5"
          name="phone"
          size="xs"
        />
        <span class="truncate">{{ props.phone }}</span>
      </div>

      <p class="mt-0.5 truncate text-[11px] leading-[14px] font-normal">
        {{ props.time }}
      </p>
    </div>
  </article>
</template>
