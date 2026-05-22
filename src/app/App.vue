<script setup lang="ts">
import { RouterView } from 'vue-router'
import { useAppTheme } from '@/shared/lib/theme'

useAppTheme()
</script>

<template>
  <RouterView />
</template>
