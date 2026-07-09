import { useState, useRef, useCallback, useEffect } from 'react'

interface StopwatchState {
  elapsedMs: number
  running: boolean
  laps: number[]
  lastLapMs: number
}

export function formatTime(ms: number): string {
  const minutes = Math.floor(ms / 60000)
  const seconds = Math.floor((ms % 60000) / 1000)
  const centiseconds = Math.floor((ms % 1000) / 10)

  return [
    String(minutes).padStart(2, '0'),
    ':',
    String(seconds).padStart(2, '0'),
    '.',
    String(centiseconds).padStart(2, '0'),
  ].join('')
}

export function useStopwatch() {
  const [state, setState] = useState<StopwatchState>({
    elapsedMs: 0,
    running: false,
    laps: [],
    lastLapMs: 0,
  })

  // useRef for the interval ID — it's not render state, it's an imperative handle
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const start = useCallback(() => {
    setState((prev) => {
      if (prev.running) return prev

      return { ...prev, running: true }
    })
  }, [])

  const stop = useCallback(() => {
    setState((prev) => {
      if (!prev.running) return prev

      return { ...prev, running: false }
    })
  }, [])

  const reset = useCallback(() => {
    setState({ elapsedMs: 0, running: false, laps: [], lastLapMs: 0 })
  }, [])

  const lap = useCallback(() => {
    setState((prev) => {
      if (!prev.running) return prev

      return {
        ...prev,
        laps: [...prev.laps, prev.elapsedMs - prev.lastLapMs],
        lastLapMs: prev.elapsedMs,
      }
    })
  }, [])

  // Effect manages the interval — starts/stops based on running state
  useEffect(() => {
    if (!state.running) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }

      return
    }

    intervalRef.current = setInterval(() => {
      setState((prev) => ({ ...prev, elapsedMs: prev.elapsedMs + 10 }))
    }, 10)

    // Cleanup on unmount or when running changes
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [state.running])

  return {
    ...state,
    formatted: formatTime(state.elapsedMs),
    start,
    stop,
    reset,
    lap,
  }
}
