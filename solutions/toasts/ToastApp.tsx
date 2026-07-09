import { useToast } from './useToast'
import ToastContainer from './ToastContainer'
import styles from './ToastApp.module.css'

export default function ToastApp() {
  const { toasts, addToast, removeToast } = useToast()

  return (
    <div className={styles.container}>
      <h2>Toast Notifications</h2>

      <div className={styles.buttons}>
        <button type="button" onClick={() => addToast({ message: 'Item saved successfully!', type: 'success' })}>
          Success Toast
        </button>

        <button type="button" onClick={() => addToast({ message: 'Something went wrong.', type: 'error' })}>
          Error Toast (no auto-dismiss)
        </button>

        <button type="button" onClick={() => addToast({ message: 'Here is some info.', type: 'info' })}>
          Info Toast
        </button>

        <button type="button" onClick={() => addToast({ message: 'Quick flash!', type: 'info', duration: 1000 })}>
          1s Toast
        </button>
      </div>

      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </div>
  )
}
