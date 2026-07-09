import { useTheme } from './ThemeContext'
import ThemeControls from './ThemeControls'
import styles from './ThemedCard.module.css'

export default function ThemedCard() {
  const { resolved } = useTheme()

  return (
    <div className={styles[resolved]}>
      <h3>I'm a themed card</h3>

      <p>Current resolved theme: <strong>{resolved}</strong></p>

      <ThemeControls />
    </div>
  )
}
