import { useState, useCallback } from 'react'
import AccordionItem from './AccordionItem'
import styles from './AccordionApp.module.css'

interface FaqEntry {
  id: string
  question: string
  answer: string
}

const faqs: FaqEntry[] = [
  {
    id: 'hooks',
    question: 'What are React hooks?',
    answer: 'Hooks are functions that let you use state and other React features in function components. They follow two rules: only call at the top level, and only call from React functions.',
  },
  {
    id: 'memo',
    question: 'When should I use React.memo?',
    answer: 'Use React.memo when a component re-renders frequently with the same props. It performs a shallow comparison of props and skips re-rendering if they haven\'t changed. Don\'t use it everywhere — the comparison itself has a cost.',
  },
  {
    id: 'effects',
    question: 'What is useEffect for?',
    answer: 'useEffect synchronizes your component with an external system — DOM manipulation, network requests, subscriptions. It\'s not for derived state (use useMemo) or event responses (use event handlers).',
  },
]

interface AccordionAppProps {
  exclusive?: boolean
}

export default function AccordionApp({ exclusive = true }: AccordionAppProps) {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set())

  const handleToggle = useCallback((id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev)

      if (next.has(id)) {
        next.delete(id)
      } else if (exclusive) {
        return new Set([id])
      } else {
        next.add(id)
      }

      return next

    })
  }, [exclusive])

  return (
    <div className={styles.container}>
      <h2>FAQ</h2>

      <div className={styles.list}>
        {faqs.map((faq) => (
          <AccordionItem
            key={faq.id}
            id={faq.id}
            isOpen={openIds.has(faq.id)}
            onToggle={handleToggle}
            header={faq.question}
          >
            <p>{faq.answer}</p>
          </AccordionItem>
        ))}
      </div>
    </div>
  )
}
