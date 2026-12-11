export type AppThemeName = 'light' | 'dark'

type AppThemeColors = Record<string, string> & {
  background: string
  surface: string
  primary: string
  secondary: string
  success: string
  warning: string
  error: string
  info: string
  'on-background': string
  'on-surface': string
  'on-primary': string
  'on-secondary': string
  'on-success': string
  'on-warning': string
  'on-error': string
  'on-info': string
}

export interface AppPalette {
  background: string
  surface: string
  surfaceLight: string
  surfaceBright: string
  surfaceVariant: string
  primary: string
  primaryText: string
  onPrimary: string
  text: string
  secondaryText: string
  muted: string
  border: string
  error: string
  warning: string
  info: string
  success: string
}

export const darkPalette: AppPalette = {
  background: '#0f1634',
  surface: '#182047',
  surfaceLight: '#1e2858',
  surfaceBright: '#243064',
  surfaceVariant: '#222c5c',
  primary: '#9db3ff',
  primaryText: '#b4c4ff',
  onPrimary: '#0f1634',
  text: '#eef2ff',
  secondaryText: '#b5bee0',
  muted: '#7b86b5',
  border: '#4a5890',
  error: '#ff8a8a',
  warning: '#ffc266',
  info: '#7cc8f0',
  success: '#6fd6a0',
}

export const lightPalette: AppPalette = {
  background: '#e9eef6',
  surface: '#ffffff',
  surfaceLight: '#f4f7fc',
  surfaceBright: '#ffffff',
  surfaceVariant: '#dce5f2',
  primary: '#2446c8',
  primaryText: '#2446c8',
  onPrimary: '#ffffff',
  text: '#14214f',
  secondaryText: '#3f4b78',
  muted: '#66719a',
  border: '#7d8cb5',
  error: '#b3261e',
  warning: '#8a5a00',
  info: '#0f5f86',
  success: '#1e7b4a',
}

export const palettes: Record<AppThemeName, AppPalette> = {
  light: lightPalette,
  dark: darkPalette,
}

export const palette = lightPalette

export const fonts = {
  body: "'Public Sans Variable', 'Public Sans', system-ui, sans-serif",
  label: "'Public Sans Variable', 'Public Sans', system-ui, sans-serif",
  display: "'Bricolage Grotesque Variable', 'Bricolage Grotesque', 'Public Sans Variable', system-ui, sans-serif",
  hand: "'Caveat Variable', 'Caveat', cursive",
} as const

export const typeScale = {
  h1: '48px',
  h2: '32px',
  h3: '24px',
  h4: '22px',
  h5: '20px',
  h6: '16px',
  button: '16px',
  bodyLarge: '18px',
  body: '15px',
  bodySmall: '14px',
  label: '13px',
  caption: '12px',
} as const

function hexToRgbString(hex: string): string {
  const value = hex.replace('#', '')
  const r = Number.parseInt(value.slice(0, 2), 16)
  const g = Number.parseInt(value.slice(2, 4), 16)
  const b = Number.parseInt(value.slice(4, 6), 16)
  return `${r}, ${g}, ${b}`
}

const darkGreyScale = {
  grey: '#a3a3ab',
  'grey-lighten-5': '#f3f3f3',
  'grey-lighten-4': '#e2e2e8',
  'grey-lighten-3': '#cfcfd6',
  'grey-lighten-2': '#bcbcc4',
  'grey-lighten-1': '#aaaab2',
  'grey-darken-1': '#c6c6ce',
  'grey-darken-2': '#b8b8c0',
  'grey-darken-3': '#a3a3ab',
  'grey-darken-4': '#8f8f97',
}

const lightGreyScale = {
  grey: '#5a5a62',
  'grey-lighten-5': '#f7f7f9',
  'grey-lighten-4': '#e9e9ee',
  'grey-lighten-3': '#d6d6dd',
  'grey-lighten-2': '#6f6f78',
  'grey-lighten-1': '#62626b',
  'grey-darken-1': '#52525a',
  'grey-darken-2': '#45454c',
  'grey-darken-3': '#36363c',
  'grey-darken-4': '#2a2a2f',
}

function buildDarkColors (): AppThemeColors {
  return {
    primary: darkPalette.primary,
    'on-primary': darkPalette.onPrimary,
    'primary-darken-1': darkPalette.primary,
    'on-primary-darken-1': darkPalette.onPrimary,
    'primary-darken-2': darkPalette.primary,
    'on-primary-darken-2': darkPalette.onPrimary,
    'primary-lighten-1': darkPalette.primary,
    'on-primary-lighten-1': darkPalette.onPrimary,
    'primary-lighten-2': darkPalette.primary,
    'on-primary-lighten-2': darkPalette.onPrimary,
    secondary: darkPalette.secondaryText,
    'on-secondary': darkPalette.background,
    'secondary-darken-1': '#9a9aa2',
    'on-secondary-darken-1': darkPalette.background,
    'secondary-lighten-1': '#d0d0d6',
    'on-secondary-lighten-1': darkPalette.background,
    accent: darkPalette.primary,
    'on-accent': darkPalette.onPrimary,
    background: darkPalette.background,
    'on-background': darkPalette.text,
    surface: darkPalette.surface,
    'on-surface': darkPalette.text,
    'surface-bright': darkPalette.surfaceBright,
    'on-surface-bright': darkPalette.text,
    'surface-light': darkPalette.surfaceLight,
    'on-surface-light': darkPalette.text,
    'surface-variant': darkPalette.surfaceVariant,
    'on-surface-variant': darkPalette.secondaryText,
    outline: darkPalette.border,
    'outline-variant': '#34407a',
    shadow: '#000000',
    error: darkPalette.error,
    'on-error': darkPalette.onPrimary,
    success: darkPalette.success,
    'on-success': darkPalette.onPrimary,
    warning: darkPalette.warning,
    'on-warning': darkPalette.onPrimary,
    info: darkPalette.info,
    'on-info': darkPalette.onPrimary,
    white: '#ffffff',
    'on-white': darkPalette.background,
    black: darkPalette.background,
    'on-black': darkPalette.text,
    ...darkGreyScale,
    'on-grey': darkPalette.background,
    'on-grey-lighten-5': darkPalette.background,
    'on-grey-lighten-4': darkPalette.background,
    'on-grey-lighten-3': darkPalette.background,
    'on-grey-lighten-2': darkPalette.background,
    'on-grey-lighten-1': darkPalette.background,
    'on-grey-darken-1': darkPalette.background,
    'on-grey-darken-2': darkPalette.background,
    'on-grey-darken-3': darkPalette.background,
    'on-grey-darken-4': darkPalette.background,
    blue: darkPalette.info,
    'on-blue': darkPalette.onPrimary,
    green: darkPalette.success,
    'on-green': darkPalette.onPrimary,
    'light-green': darkPalette.success,
    'on-light-green': darkPalette.onPrimary,
    red: darkPalette.error,
    'on-red': darkPalette.onPrimary,
    orange: darkPalette.warning,
    'on-orange': darkPalette.onPrimary,
    'deep-orange': darkPalette.error,
    'on-deep-orange': darkPalette.onPrimary,
    gold: darkPalette.primary,
    'on-gold': darkPalette.onPrimary,
    purple: darkPalette.primary,
    'on-purple': darkPalette.onPrimary,
    indigo: darkPalette.info,
    'on-indigo': darkPalette.onPrimary,
    teal: darkPalette.info,
    'on-teal': darkPalette.onPrimary,
  }
}

function buildLightColors (): AppThemeColors {
  return {
    primary: lightPalette.primary,
    'on-primary': lightPalette.onPrimary,
    'primary-darken-1': '#1b37a3',
    'on-primary-darken-1': lightPalette.onPrimary,
    'primary-darken-2': '#142a80',
    'on-primary-darken-2': lightPalette.onPrimary,
    'primary-lighten-1': '#4a68dc',
    'on-primary-lighten-1': lightPalette.onPrimary,
    'primary-lighten-2': '#7c93eb',
    'on-primary-lighten-2': lightPalette.onPrimary,
    secondary: lightPalette.secondaryText,
    'on-secondary': '#ffffff',
    'secondary-darken-1': '#3f4238',
    'on-secondary-darken-1': '#ffffff',
    'secondary-lighten-1': '#686c60',
    'on-secondary-lighten-1': '#ffffff',
    accent: lightPalette.primary,
    'on-accent': lightPalette.onPrimary,
    background: lightPalette.background,
    'on-background': lightPalette.text,
    surface: lightPalette.surface,
    'on-surface': lightPalette.text,
    'surface-bright': lightPalette.surfaceBright,
    'on-surface-bright': lightPalette.text,
    'surface-light': lightPalette.surfaceLight,
    'on-surface-light': lightPalette.text,
    'surface-variant': lightPalette.surfaceVariant,
    'on-surface-variant': lightPalette.secondaryText,
    outline: lightPalette.border,
    'outline-variant': '#c9d5ea',
    shadow: '#000000',
    error: lightPalette.error,
    'on-error': '#ffffff',
    success: lightPalette.success,
    'on-success': '#ffffff',
    warning: lightPalette.warning,
    'on-warning': '#ffffff',
    info: lightPalette.info,
    'on-info': '#ffffff',
    white: '#ffffff',
    'on-white': lightPalette.text,
    black: lightPalette.text,
    'on-black': '#ffffff',
    ...lightGreyScale,
    'on-grey': '#ffffff',
    'on-grey-lighten-5': lightPalette.text,
    'on-grey-lighten-4': lightPalette.text,
    'on-grey-lighten-3': lightPalette.text,
    'on-grey-lighten-2': '#ffffff',
    'on-grey-lighten-1': '#ffffff',
    'on-grey-darken-1': '#ffffff',
    'on-grey-darken-2': '#ffffff',
    'on-grey-darken-3': '#ffffff',
    'on-grey-darken-4': '#ffffff',
    blue: lightPalette.info,
    'on-blue': '#ffffff',
    green: lightPalette.success,
    'on-green': '#ffffff',
    'light-green': '#388e3c',
    'on-light-green': '#ffffff',
    red: lightPalette.error,
    'on-red': '#ffffff',
    orange: lightPalette.warning,
    'on-orange': '#ffffff',
    'deep-orange': '#bf360c',
    'on-deep-orange': '#ffffff',
    gold: '#7a5b00',
    'on-gold': '#ffffff',
    purple: '#6a1b9a',
    'on-purple': '#ffffff',
    indigo: '#283593',
    'on-indigo': '#ffffff',
    teal: '#00695c',
    'on-teal': '#ffffff',
  }
}

export function createAppTheme (mode: AppThemeName = 'light') {
  const light = mode === 'light'
  return {
    dark: !light,
    colors: light ? buildLightColors() : buildDarkColors(),
    variables: {
      'border-color': light ? '#14214f' : darkPalette.border,
      'border-opacity': light ? 0.2 : 0.32,
      'high-emphasis-opacity': 0.87,
      'medium-emphasis-opacity': light ? 0.65 : 0.7,
      'disabled-opacity': light ? 0.45 : 0.5,
      'idle-opacity': light ? 0.08 : 0.1,
      'hover-opacity': light ? 0.06 : 0.04,
      'focus-opacity': 0.12,
      'selected-opacity': light ? 0.1 : 0.08,
      'activated-opacity': light ? 0.14 : 0.12,
      'pressed-opacity': light ? 0.18 : 0.16,
      'dragged-opacity': 0.08,
    },
  }
}

export const THEME_STORAGE_KEY = 'csu-smartscore-theme'

export function isAppThemeName (value: string | null): value is AppThemeName {
  return value === 'light' || value === 'dark'
}

export function getStoredTheme (): AppThemeName {
  if (typeof window === 'undefined') return 'light'
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    return isAppThemeName(stored) ? stored : 'light'
  } catch {
    return 'light'
  }
}

export function persistTheme (mode: AppThemeName): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode)
  } catch {
    // Storage can be unavailable in privacy modes; theme still applies for the session.
  }
}

export function installDesignTokens (mode: AppThemeName = 'light'): void {
  if (typeof document === 'undefined') return

  const root = document.documentElement
  const colors = palettes[mode]
  const shadow = mode === 'light' ? '110, 116, 100' : hexToRgbString(colors.background)
  const variables: Record<string, string> = {
    '--app-color-background': colors.background,
    '--app-color-surface': colors.surface,
    '--app-color-surface-light': colors.surfaceLight,
    '--app-color-surface-bright': colors.surfaceBright,
    '--app-color-surface-variant': colors.surfaceVariant,
    '--app-color-primary': colors.primary,
    '--app-color-primary-text': colors.primaryText,
    '--app-color-on-primary': colors.onPrimary,
    '--app-color-text': colors.text,
    '--app-color-text-secondary': colors.secondaryText,
    '--app-color-muted': colors.muted,
    '--app-color-border': colors.border,
    '--app-color-error': colors.error,
    '--app-color-warning': colors.warning,
    '--app-color-info': colors.info,
    '--app-color-success': colors.success,
    '--app-color-background-rgb': hexToRgbString(colors.background),
    '--app-color-surface-rgb': hexToRgbString(colors.surface),
    '--app-color-surface-light-rgb': hexToRgbString(colors.surfaceLight),
    '--app-color-surface-bright-rgb': hexToRgbString(colors.surfaceBright),
    '--app-color-surface-variant-rgb': hexToRgbString(colors.surfaceVariant),
    '--app-color-primary-rgb': hexToRgbString(colors.primary),
    '--app-color-primary-text-rgb': hexToRgbString(colors.primaryText),
    '--app-color-text-rgb': hexToRgbString(colors.text),
    '--app-color-secondary-text-rgb': hexToRgbString(colors.secondaryText),
    '--app-color-muted-rgb': hexToRgbString(colors.muted),
    '--app-color-border-rgb': hexToRgbString(colors.border),
    '--app-color-error-rgb': hexToRgbString(colors.error),
    '--app-color-warning-rgb': hexToRgbString(colors.warning),
    '--app-color-info-rgb': hexToRgbString(colors.info),
    '--app-color-success-rgb': hexToRgbString(colors.success),
    '--app-color-shadow-rgb': shadow,
    '--app-font-body': fonts.body,
    '--app-font-label': fonts.label,
    '--app-font-display': fonts.display,
    '--app-font-hand': fonts.hand,
    '--app-text-h1': typeScale.h1,
    '--app-text-h2': typeScale.h2,
    '--app-text-h3': typeScale.h3,
    '--app-text-h4': typeScale.h4,
    '--app-text-h5': typeScale.h5,
    '--app-text-h6': typeScale.h6,
    '--app-text-button': typeScale.button,
    '--app-text-body-large': typeScale.bodyLarge,
    '--app-text-body': typeScale.body,
    '--app-text-body-small': typeScale.bodySmall,
    '--app-text-label': typeScale.label,
    '--app-text-caption': typeScale.caption,
  }

  Object.entries(variables).forEach(([name, value]) => {
    root.style.setProperty(name, value)
  })

  root.dataset.appTheme = mode
  root.style.colorScheme = mode

  const themeColor = document.querySelector('meta[name="theme-color"]')
  if (themeColor) {
    themeColor.setAttribute('content', colors.background)
  }
}
