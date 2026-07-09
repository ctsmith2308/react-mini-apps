import { useReducer, useCallback, useRef } from 'react'

export type ToastType = 'success' | 'error' | 'info'

export interface Toast {
  id: string
  message: string
  type: ToastType
  duration: number
}

interface AddToastOptions {
  message: string
  type?: ToastType
  /** Duration in ms. 0 = no auto-dismiss. Errors default to 0. */
  duration?: number
}

type ToastAction =
  | { type: 'add'; toast: Toast }
  | { type: 'remove'; id: string }

function toastReducer(state: Toast[], action: ToastAction): Toast[] {
  switch (action.type) {
    case 'add':
      return [...state, action.toast]
    case 'remove':
      return state.filter((t) => t.id !== action.id)
  }
}

export function useToast() {
  const [toasts, dispatch] = useReducer(toastReducer, [])

  // Track timers so we can clear on manual dismiss
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map())

  const removeToast = useCallback((id: string) => {
    const timer = timersRef.current.get(id)
    if (timer) {
      clearTimeout(timer)
      timersRef.current.delete(id)
    }

    dispatch({ type: 'remove', id })
  }, [])

  const addToast = useCallback((options: AddToastOptions) => {
    const type = options.type ?? 'info'
    const duration = options.duration ?? (type === 'error' ? 0 : 3000)

    const toast: Toast = {
      id: crypto.randomUUID(),
      message: options.message,
      type,
      duration,
    }

    dispatch({ type: 'add', toast })

    if (duration > 0) {
      const timer = setTimeout(() => removeToast(toast.id), duration)
      timersRef.current.set(toast.id, timer)
    }
  }, [removeToast])

  return { toasts, addToast, removeToast }
}
