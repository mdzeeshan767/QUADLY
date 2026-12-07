import { useCallback, useEffect, useState } from 'react'
 
export type Theme = 'dark' | 'light'
 
const KEY = 'quadly-theme'
 
function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // localStorage can be blocked (private mode); fall through to the system setting
  }
  // No saved choice: follow the device setting.
  // To always start dark instead, replace this line with: return 'dark'
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}
 
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
 
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem(KEY, theme)
    } catch {
      // ignore
    }
  }, [theme])
 
  const toggle = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }, [])
 
  return { theme, toggle }
}
 
