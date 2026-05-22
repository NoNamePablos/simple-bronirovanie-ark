import type { BookingsPageSkeletonEvent } from './bookingsPageSkeleton.types'

export const BOOKINGS_PAGE_SKELETON_DATE_WIDTHS = [
  66,
  66,
  86,
  87,
  66,
] as const

export const BOOKINGS_PAGE_SKELETON_ZONE_WIDTHS = [
  49,
  50,
  94,
] as const

export const BOOKINGS_PAGE_SKELETON_COLUMNS = Array
  .from({ length: 18 }, (_value, index): string => `column-${index}`)

export const BOOKINGS_PAGE_SKELETON_TIME_SLOTS = [
  '11:00',
  '11:30',
  '12:00',
  '12:30',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
  '21:30',
  '22:00',
  '22:30',
  '23:00',
  '23:30',
] as const

export const BOOKINGS_PAGE_SKELETON_EVENTS: BookingsPageSkeletonEvent[] = [
  {
    className: 'bookings-page-skeleton__event--order',
    id: 'event-1',
    style: { height: '80px', left: '52px', top: '160px', width: '80px' },
  },
  {
    className: 'bookings-page-skeleton__event--order',
    id: 'event-2',
    style: { height: '80px', left: '132px', top: '160px', width: '80px' },
  },
  {
    className: 'bookings-page-skeleton__event--banquet',
    id: 'event-3',
    style: { height: '76px', left: '292px', top: '160px', width: '80px' },
  },
  {
    className: 'bookings-page-skeleton__event--booking',
    id: 'event-4',
    style: { height: '78px', left: '452px', top: '160px', width: '80px' },
  },
  {
    className: 'bookings-page-skeleton__event--order',
    id: 'event-5',
    style: { height: '140px', left: '52px', top: '280px', width: '80px' },
  },
  {
    className: 'bookings-page-skeleton__event--booking',
    id: 'event-6',
    style: { height: '120px', left: '137px', top: '330px', width: '74px' },
  },
  {
    className: 'bookings-page-skeleton__event--order',
    id: 'event-7',
    style: { height: '110px', left: '216px', top: '320px', width: '76px' },
  },
  {
    className: 'bookings-page-skeleton__event--queue',
    id: 'event-8',
    style: { height: '92px', left: '216px', top: '510px', width: '76px' },
  },
  {
    className: 'bookings-page-skeleton__event--order',
    id: 'event-9',
    style: { height: '120px', left: '372px', top: '280px', width: '80px' },
  },
  {
    className: 'bookings-page-skeleton__event--booking',
    id: 'event-10',
    style: { height: '160px', left: '452px', top: '300px', width: '40px' },
  },
  {
    className: 'bookings-page-skeleton__event--order',
    id: 'event-11',
    style: { height: '88px', left: '496px', top: '335px', width: '36px' },
  },
  {
    className: 'bookings-page-skeleton__event--order',
    id: 'event-12',
    style: { height: '180px', left: '612px', top: '280px', width: '80px' },
  },
  {
    className: 'bookings-page-skeleton__event--order',
    id: 'event-13',
    style: { height: '72px', left: '1012px', top: '130px', width: '80px' },
  },
  {
    className: 'bookings-page-skeleton__event--booking',
    id: 'event-14',
    style: { height: '210px', left: '1092px', top: '510px', width: '80px' },
  },
  {
    className: 'bookings-page-skeleton__event--order',
    id: 'event-15',
    style: { height: '140px', left: '1252px', top: '240px', width: '80px' },
  },
]
