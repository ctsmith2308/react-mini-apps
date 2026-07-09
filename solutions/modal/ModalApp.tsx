import { useState } from 'react'
import ModalDialog from './ModalDialog'
import styles from './ModalApp.module.css'

export default function ModalApp() {
  const [showConfirm, setShowConfirm] = useState(false)
  const [showInfo, setShowInfo] = useState(false)

  return (
    <div className={styles.container}>
      <h2>Modal Dialog</h2>

      <div className={styles.buttons}>
        <button type="button" onClick={() => setShowConfirm(true)}>Open Confirm Modal</button>

        <button type="button" onClick={() => setShowInfo(true)}>Open Info Modal</button>
      </div>

      <ModalDialog
        open={showConfirm}
        onClose={() => setShowConfirm(false)}
        title="Confirm Action"
        footer={
          <>
            <button type="button" onClick={() => setShowConfirm(false)}>Cancel</button>

            <button type="button" onClick={() => setShowConfirm(false)} style={{ fontWeight: 'bold' }}>Confirm</button>
          </>
        }
      >
        <p>Are you sure you want to proceed? This action cannot be undone.</p>

        <p><em>(Try pressing Escape or clicking the backdrop to close)</em></p>
      </ModalDialog>

      <ModalDialog
        open={showInfo}
        onClose={() => setShowInfo(false)}
        title="Information"
      >
        <p>This modal has no footer prop, so no footer renders.</p>

        <p>The native <code>&lt;dialog&gt;</code> handles focus trapping and Escape automatically.</p>
      </ModalDialog>
    </div>
  )
}
