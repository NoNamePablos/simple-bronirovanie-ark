<script setup lang="ts">
import type { AppHeaderEmits, AppHeaderProps } from './appHeader.types'
import { computed } from 'vue'
import { AppButton, AppInput } from '@/shared/ui'

defineOptions({
  name: 'AppHeader',
})

const props = withDefaults(defineProps<AppHeaderProps>(), {
  restaurantName: '',
  searchPlaceholder: '⌘+Л поиск по имени',
  searchValue: '',
  theme: 'dark',
})

const emit = defineEmits<AppHeaderEmits>()

const themeButtonLabel = computed<string>(() => {
  return props.theme === 'dark' ? 'Включить светлую тему' : 'Включить темную тему'
})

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
  <header class="app-header">
    <p class="app-header__restaurant">
      AIRESTO<span v-if="props.restaurantName"> | {{ props.restaurantName }}</span>
    </p>

    <div class="app-header__actions">
      <AppInput
        :model-value="props.searchValue"
        aria-label="Поиск по имени"
        class="app-header__search"
        :placeholder="props.searchPlaceholder"
        size="s"
        type="search"
        @update:model-value="handleSearchUpdate"
      />
      <AppButton
        :aria-label="themeButtonLabel"
        icon="sun"
        icon-button
        size="xs"
        @click="handleThemeToggle"
      />
      <AppButton
        aria-label="Выйти"
        class="app-header__logout"
        icon="exit"
        size="xs"
        @click="handleLogout"
      >
        Выйти
      </AppButton>
    </div>
  </header>
</template>

<style scoped lang="scss">
@import './styles/styles.scss';
</style>
