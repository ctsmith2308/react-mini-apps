import { useRef, useEffect, useImperativeHandle, forwardRef, type ReactNode } from 'react'
import styles from './ModalDialog.module.css'

export interface ModalHandle {
  showModal: () => void
  close: () => void
}

interface ModalDialogProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  footer?: ReactNode
}

const ModalDialog = forwardRef<ModalHandle, ModalDialogProps>(
  function ModalDialog({ open, onClose, title, children, footer }, ref) {
    const dialogRef = useRef<HTMLDialogElement>(null)

    useImperativeHandle(ref, () => ({
      showModal: () => dialogRef.current?.showModal(),
      close: () => dialogRef.current?.close(),
    }))

    useEffect(() => {
      const el = dialogRef.current
      if (!el) return

      if (open) {
        el.showModal()
      } else {
        el.close()
      }

    }, [open])

    useEffect(() => {
      const el = dialogRef.current
      if (!el) return

      const handleClose = () => onClose()
      el.addEventListener('close', handleClose)

      return () => el.removeEventListener('close', handleClose)
    }, [onClose])

    function handleClick(e: React.MouseEvent) {
      if (e.target === dialogRef.current) {
        onClose()
      }
    }

    return (
      <dialog
        ref={dialogRef}
        aria-labelledby="modal-title"
        onClick={handleClick}
        className={styles.dialog}
      >
        <header className={styles.header}>
          <h2 id="modal-title" className={styles.title}>{title}</h2>

          <button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className={styles.closeBtn}
          >
            &times;
          </button>
        </header>

        <div className={styles.body}>
          {children}
        </div>

        {footer && (
          <footer className={styles.footer}>
            {footer}
          </footer>
        )}
      </dialog>
    )
  },
)

export default ModalDialog
