const TIME_MATCHER = /T(?<hours>\d{2}):(?<minutes>\d{2})/

export const getDateKeyFromIso = (dateTime: string): string => dateTime.slice(0, 10)

export const getMinutesFromTime = (time: string): number => {
  const [hours = '0', minutes = '0'] = time.split(':')

  return Number(hours) * 60 + Number(minutes)
}

export const getMinutesFromIso = (dateTime: string): number => {
  const match = TIME_MATCHER.exec(dateTime)

  if (!match?.groups)
    return 0

  return Number(match.groups.hours) * 60 + Number(match.groups.minutes)
}

export const formatMinutesAsTime = (minutes: number): string => {
  const normalizedMinutes = Math.max(minutes, 0)
  const hours = Math.floor(normalizedMinutes / 60)
  const restMinutes = Math.floor(normalizedMinutes) % 60

  return `${hours.toString().padStart(2, '0')}:${restMinutes.toString().padStart(2, '0')}`
}

export const formatIsoTime = (dateTime: string): string => formatMinutesAsTime(getMinutesFromIso(dateTime))

export const formatIsoTimeRange = (startTime: string, endTime: string): string => {
  return `${formatIsoTime(startTime)}-${formatIsoTime(endTime)}`
}

export const getCurrentMinutesInTimezone = (timezone: string, currentDate = new Date()): number => {
  const parts = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    hourCycle: 'h23',
    minute: '2-digit',
    second: '2-digit',
    timeZone: timezone,
  }).formatToParts(currentDate)

  const hours = Number(parts.find((part): boolean => part.type === 'hour')?.value ?? 0)
  const minutes = Number(parts.find((part): boolean => part.type === 'minute')?.value ?? 0)
  const seconds = Number(parts.find((part): boolean => part.type === 'second')?.value ?? 0)

  return hours * 60 + minutes + seconds / 60
}
