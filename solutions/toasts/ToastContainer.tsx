import { createPortal } from 'react-dom'
import type { Toast } from './useToast'
import ToastItem from './ToastItem'
import styles from './ToastContainer.module.css'

interface ToastContainerProps {
  toasts: Toast[]
  onDismiss: (id: string) => void
}

export default function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return createPortal(
    <div aria-label="Notifications" className={styles.container}>
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>,
    document.body,
  )
}
