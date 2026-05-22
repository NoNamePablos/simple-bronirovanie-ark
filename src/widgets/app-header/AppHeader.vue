<script setup lang="ts">
import type { AppHeaderEmits, AppHeaderProps } from './appHeader.types'
import { AppButton, AppInput } from '@/shared/ui'

defineOptions({
  name: 'AppHeader',
})

const props = withDefaults(defineProps<AppHeaderProps>(), {
  restaurantName: 'Ресторан',
  searchPlaceholder: '⌘+Л поиск по телефону',
  searchValue: '',
})

const emit = defineEmits<AppHeaderEmits>()

const handleSearchUpdate = (value: string): void => {
  emit('updateSearch', value)
}

const handleThemeToggle = (): void => {
  emit('toggleTheme')
}

const handleLogout = (): void => {
  emit('logout')
}
</script>

<template>
  <header class="flex min-h-14 items-center justify-between gap-4 rounded-card bg-app-panel px-4">
    <div>
      <p class="text-xs text-text-muted">
        {{ props.restaurantName }}
      </p>
      <h1 class="text-lg font-semibold text-app-text">
        {{ props.title }}
      </h1>
    </div>

    <div class="flex items-center gap-2">
      <AppInput
        :model-value="props.searchValue"
        aria-label="Поиск по телефону"
        class="hidden w-[255px] sm:inline-flex"
        :placeholder="props.searchPlaceholder"
        size="m"
        type="search"
        @update:model-value="handleSearchUpdate"
      />
      <AppButton
        aria-label="Переключить тему"
        icon="sun"
        icon-button
        size="m"
        @click="handleThemeToggle"
      />
      <AppButton
        aria-label="Выйти"
        icon="exit"
        icon-button
        size="m"
        @click="handleLogout"
      />
    </div>
  </header>
</template>
