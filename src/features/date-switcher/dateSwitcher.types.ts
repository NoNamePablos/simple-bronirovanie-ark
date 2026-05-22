export interface DateSwitcherItem {
  date: string
  id: string
  weekday: string
}

export interface DateSwitcherProps {
  dates: DateSwitcherItem[]
  selectedDateId: string
}

export interface DateSwitcherEmits {
  select: [id: string]
}
