import { memo, type ReactNode } from 'react'
import styles from './AccordionItem.module.css'

interface AccordionItemProps {
  id: string
  isOpen: boolean
  onToggle: (id: string) => void
  header: ReactNode
  children: ReactNode
}

const AccordionItem = memo(function AccordionItem({ id, isOpen, onToggle, header, children }: AccordionItemProps) {
  const panelId = `accordion-panel-${id}`
  const headerId = `accordion-header-${id}`

  return (
    <div className={styles.item}>
      <h3 style={{ margin: 0 }}>
        <button
          id={headerId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(id)}
          className={styles.trigger}
        >
          {header}

          <span className={isOpen ? styles.iconOpen : styles.icon}>
            &#9656;
          </span>
        </button>
      </h3>

      {isOpen && (
        <div
          id={panelId}
          role="region"
          aria-labelledby={headerId}
          className={styles.panel}
        >
          {children}
        </div>
      )}
    </div>
  )
})

export default AccordionItem
