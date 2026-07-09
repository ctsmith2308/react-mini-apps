import { ThemeProvider } from './ThemeContext'
import ThemedCard from './ThemedCard'
import styles from './ThemeSwitcherApp.module.css'

export default function ThemeSwitcherApp() {
  return (
    <ThemeProvider>
      <div className={styles.container}>
        <h2>Theme Switcher</h2>

        <ThemedCard />
      </div>
    </ThemeProvider>
  )
}
