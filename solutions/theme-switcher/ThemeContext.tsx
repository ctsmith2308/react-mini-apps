import { createContext, useContext, useState, useEffect, useSyncExternalStore, type ReactNode } from 'react'

type Theme = 'light' | 'dark' | 'system'

interface ThemeContextValue {
  theme: Theme
  resolved: 'light' | 'dark'
  setTheme: (t: Theme) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

// useSyncExternalStore to subscribe to the OS color scheme preference
function useSystemTheme(): 'light' | 'dark' {
  return useSyncExternalStore(
    (callback) => {
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      mq.addEventListener('change', callback)
      return () => mq.removeEventListener('change', callback)
    },
    () => (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  )
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('system')
  const systemTheme = useSystemTheme()

  const resolved = theme === 'system' ? systemTheme : theme

  // Sync to DOM so CSS selectors can react
  useEffect(() => {
    document.documentElement.dataset.theme = resolved
  }, [resolved])

  function toggleTheme() {
    setTheme(resolved === 'light' ? 'dark' : 'light')
  }

  return (
    <ThemeContext.Provider value={{ theme, resolved, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme() must be used within a <ThemeProvider>')
  }

  return ctx
}
