import type { Toast } from './useToast'
import styles from './ToastItem.module.css'

interface ToastItemProps {
  toast: Toast
  onDismiss: (id: string) => void
}

export default function ToastItem({ toast, onDismiss }: ToastItemProps) {
  return (
    <div
      role="alert"
      aria-live="polite"
      aria-atomic="true"
      className={styles[toast.type]}
    >
      <span className={styles.message}>{toast.message}</span>

      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => onDismiss(toast.id)}
        className={styles.closeBtn}
      >
        &times;
      </button>
    </div>
  )
}
