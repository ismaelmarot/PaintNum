import type { MouseEventHandler } from "react"

export interface TopBarProps {
  hasImage: boolean
  replaceButtonProps?: {
    label: string
    onClick: MouseEventHandler<HTMLButtonElement>
  }
}