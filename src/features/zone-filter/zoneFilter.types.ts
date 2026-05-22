export interface ZoneFilterItem {
  id: string
  label: string
}

export interface ZoneFilterProps {
  selectedZoneIds: string[]
  zones: ZoneFilterItem[]
}

export interface ZoneFilterEmits {
  toggle: [id: string]
}
