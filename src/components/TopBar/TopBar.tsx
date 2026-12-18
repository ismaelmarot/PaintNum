import { Bar, Brand, BrandHint, GhostButton, BarActions } from '@/components/TopBar/TopBar.styles'
import type { TopBarProps } from '@/interfaces/topBar'


/** Barra superior con la identidad de la app y acciones globales. */
export function TopBar({ hasImage, replaceButtonProps }: TopBarProps) {
  return (
    <Bar>
      <Brand>
        PaintNum
        <BrandHint>Pintura por números</BrandHint>
      </Brand>
      <BarActions>
        {hasImage && replaceButtonProps && (
          <GhostButton type="button" onClick={replaceButtonProps.onClick}>
            {replaceButtonProps.label}
          </GhostButton>
        )}
      </BarActions>
    </Bar>
  )
}
