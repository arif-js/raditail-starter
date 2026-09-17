import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { palettes, radiusPresets, tokenStyle } from '../lib/palettes'
import type { PaletteName, RadiusName } from '../lib/palettes'
import { ThemeContext } from './theme-context'
import type { Mode, ThemeState } from './theme-context'

const STORAGE_KEY = 'raditail-admin:theme'

type StoredTheme = {
  palette: PaletteName
  mode: Mode
  radius: RadiusName
}

const fallbackTheme: StoredTheme = { palette: 'violet', mode: 'light', radius: 'default' }

function readStoredTheme(): StoredTheme {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallbackTheme
    const parsed = JSON.parse(raw) as Partial<StoredTheme>
    return {
      palette: parsed.palette && parsed.palette in palettes ? parsed.palette : fallbackTheme.palette,
      mode: parsed.mode === 'dark' ? 'dark' : 'light',
      radius: parsed.radius && parsed.radius in radiusPresets ? parsed.radius : fallbackTheme.radius,
    }
  } catch {
    return fallbackTheme
  }
}

/**
 * Writes the active palette / mode / radius to <html> as CSS variables.
 * Raditail reads `--rt-*`, app chrome reads `--brand-*`, so one write
 * repaints the whole surface.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StoredTheme>(readStoredTheme)

  const tokens = useMemo(() => {
    const radius = radiusPresets[state.radius]
    return {
      ...tokenStyle(state.palette, state.mode),
      '--rt-radius-sm': radius.sm,
      '--rt-radius-md': radius.md,
      '--rt-radius-lg': radius.lg,
    }
  }, [state.palette, state.mode, state.radius])

  useEffect(() => {
    const root = document.documentElement
    for (const [token, value] of Object.entries(tokens)) {
      root.style.setProperty(token, value)
    }
    root.dataset.theme = state.mode
    root.classList.toggle('dark', state.mode === 'dark')
    root.style.colorScheme = state.mode

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Storage can be unavailable (private mode); theming still works.
    }
  }, [tokens, state])

  const value = useMemo<ThemeState>(
    () => ({
      palette: state.palette,
      mode: state.mode,
      radius: state.radius,
      tokens,
      setPalette: (palette) => setState((prev) => ({ ...prev, palette })),
      setMode: (mode) => setState((prev) => ({ ...prev, mode })),
      toggleMode: () => setState((prev) => ({ ...prev, mode: prev.mode === 'dark' ? 'light' : 'dark' })),
      setRadius: (radius) => setState((prev) => ({ ...prev, radius })),
    }),
    [state, tokens],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
