const DAY_MONTH_FORMATTER = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
})

const WEEKDAY_FORMATTER = new Intl.DateTimeFormat('ru-RU', {
  timeZone: 'UTC',
  weekday: 'long',
})

const createDateFromKey = (dateKey: string): Date => {
  const [year = '0', month = '1', day = '1'] = dateKey.split('-')

  return new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)))
}

export const formatDayMonth = (dateKey: string): string => DAY_MONTH_FORMATTER.format(createDateFromKey(dateKey))

export const formatWeekday = (dateKey: string): string => WEEKDAY_FORMATTER.format(createDateFromKey(dateKey))
