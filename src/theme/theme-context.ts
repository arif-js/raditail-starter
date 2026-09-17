import { createContext, useContext } from 'react'
import type { PaletteName, RadiusName } from '../lib/palettes'

export type Mode = 'light' | 'dark'

export type ThemeState = {
  palette: PaletteName
  mode: Mode
  radius: RadiusName
  /** The exact CSS variables written to <html>, so consumers need no DOM reads. */
  tokens: Record<string, string>
  setPalette: (palette: PaletteName) => void
  setMode: (mode: Mode) => void
  toggleMode: () => void
  setRadius: (radius: RadiusName) => void
}

export const ThemeContext = createContext<ThemeState | null>(null)

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside <ThemeProvider>')
  return context
}
