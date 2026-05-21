import type { RouteRecordRaw } from 'vue-router'
import { APP_ROUTE_NAMES } from '@/app/router/routeNames'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/layouts/base/BaseLayout.vue'),
    children: [
      {
        path: '',
        name: APP_ROUTE_NAMES.BOOKINGS,
        component: () => import('@/pages/bookings/BookingsPage.vue'),
      },
    ],
  },
]
