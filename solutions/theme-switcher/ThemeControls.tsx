import { useTheme } from './ThemeContext'
import styles from './ThemeControls.module.css'

const options = ['light', 'dark', 'system'] as const

export default function ThemeControls() {
  const { theme, setTheme, toggleTheme } = useTheme()

  return (
    <fieldset className={styles.controls}>
      <legend>Choose theme</legend>

      <div className={styles.options}>
        {options.map((option) => (
          <label key={option} className={styles.option}>
            <input
              type="radio"
              name="theme"
              value={option}
              checked={theme === option}
              onChange={() => setTheme(option)}
            />
            {option}
          </label>
        ))}
      </div>

      <button type="button" onClick={toggleTheme}>Toggle Light/Dark</button>
    </fieldset>
  )
}
