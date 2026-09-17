export type PaletteName = 'violet' | 'ocean' | 'emerald' | 'rose' | 'amber'

/** Brand scales as space separated RGB channels so Tailwind's alpha works. */
export const palettes: Record<PaletteName, Record<number, string>> = {
  violet: {
    50: '245 243 255',
    100: '237 233 254',
    200: '221 214 254',
    300: '196 181 253',
    400: '167 139 250',
    500: '139 92 246',
    600: '124 58 237',
    700: '109 40 217',
    800: '91 33 182',
    900: '76 29 149',
    950: '46 16 101',
  },
  ocean: {
    50: '239 246 255',
    100: '219 234 254',
    200: '191 219 254',
    300: '147 197 253',
    400: '96 165 250',
    500: '59 130 246',
    600: '37 99 235',
    700: '29 78 216',
    800: '30 64 175',
    900: '30 58 138',
    950: '23 37 84',
  },
  emerald: {
    50: '236 253 245',
    100: '209 250 229',
    200: '167 243 208',
    300: '110 231 183',
    400: '52 211 153',
    500: '16 185 129',
    600: '5 150 105',
    700: '4 120 87',
    800: '6 95 70',
    900: '6 78 59',
    950: '2 44 34',
  },
  rose: {
    50: '255 241 242',
    100: '255 228 230',
    200: '254 205 211',
    300: '253 164 175',
    400: '251 113 133',
    500: '244 63 94',
    600: '225 29 72',
    700: '190 18 60',
    800: '159 18 57',
    900: '136 19 55',
    950: '76 5 25',
  },
  amber: {
    50: '255 251 235',
    100: '254 243 199',
    200: '253 230 138',
    300: '252 211 77',
    400: '251 191 36',
    500: '245 158 11',
    600: '217 119 6',
    700: '180 83 9',
    800: '146 64 14',
    900: '120 53 15',
    950: '69 26 3',
  },
}

export const paletteLabels: Record<PaletteName, string> = {
  violet: 'Violet',
  ocean: 'Ocean',
  emerald: 'Emerald',
  rose: 'Rose',
  amber: 'Amber',
}

/** Representative hex per palette, for swatches outside the active theme. */
export const paletteSwatches: Record<PaletteName, string> = {
  violet: '#7C3AED',
  ocean: '#2563EB',
  emerald: '#059669',
  rose: '#E11D48',
  amber: '#D97706',
}

export type RadiusName = 'sharp' | 'default' | 'round'

export const radiusPresets: Record<RadiusName, { sm: string; md: string; lg: string }> = {
  sharp: { sm: '0.125rem', md: '0.25rem', lg: '0.375rem' },
  default: { sm: '0.375rem', md: '0.5rem', lg: '0.75rem' },
  round: { sm: '0.625rem', md: '0.875rem', lg: '1.25rem' },
}

/**
 * The CSS variables for a palette/mode pair. Used both by `ThemeProvider`
 * (applied to <html>) and by the scoped preview panels on the theming page.
 */
export function tokenStyle(palette: PaletteName, mode: 'light' | 'dark'): Record<string, string> {
  const scale = palettes[palette]
  const style: Record<string, string> = {}

  for (const [shade, value] of Object.entries(scale)) {
    style[`--brand-${shade}`] = value
  }

  // Dark surfaces need a lighter step for contrast, mirroring Raditail's own
  // light/dark token pairs.
  const strong = mode === 'dark' ? scale[400] : scale[600]
  const soft = mode === 'dark' ? scale[300] : scale[500]

  style['--rt-primary'] = strong
  style['--rt-ring'] = strong
  style['--rt-accent'] = soft
  style['--rt-primary-foreground'] = '255 255 255'
  style['--rt-accent-foreground'] = '255 255 255'

  return style
}
