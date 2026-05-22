export interface AppScaleControlProps {
  decreaseDisabled?: boolean
  increaseDisabled?: boolean
  label?: string
}

export interface AppScaleControlEmits {
  decrease: []
  increase: []
}
