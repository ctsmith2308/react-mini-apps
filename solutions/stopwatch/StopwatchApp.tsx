import { useStopwatch, formatTime } from './useStopwatch'
import styles from './StopwatchApp.module.css'

export default function StopwatchApp() {
  const { running, laps, formatted, start, stop, reset, lap } = useStopwatch()

  return (
    <div className={styles.container}>
      <h2>Stopwatch</h2>

      <p className={styles.display} aria-live="polite" aria-atomic="true">
        {formatted}
      </p>

      <div className={styles.controls}>
        <button type="button" onClick={start} disabled={running} aria-label="Start stopwatch">
          Start
        </button>

        <button type="button" onClick={stop} disabled={!running} aria-label="Stop stopwatch">
          Stop
        </button>

        <button type="button" onClick={lap} disabled={!running} aria-label="Record lap time">
          Lap
        </button>

        <button type="button" onClick={reset} aria-label="Reset stopwatch">
          Reset
        </button>
      </div>

      {laps.length > 0 && (
        <ol className={styles.laps} aria-label="Lap times">
          {laps.map((lapMs, index) => (
            <li key={index}>
              Lap {index + 1}: {formatTime(lapMs)}
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
