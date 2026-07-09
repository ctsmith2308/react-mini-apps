import { useState, lazy, Suspense, type ComponentType } from 'react'
import ProfilePanel from './panels/ProfilePanel'
import SettingsPanel from './panels/SettingsPanel'
import styles from './TabsApp.module.css'

const ActivityPanel = lazy(() => import('./panels/ActivityPanel'))

interface TabConfig {
  id: string
  label: string
  component: ComponentType
}

const tabs: TabConfig[] = [
  { id: 'profile', label: 'Profile', component: ProfilePanel },
  { id: 'settings', label: 'Settings', component: SettingsPanel },
  { id: 'activity', label: 'Activity', component: ActivityPanel },
]

export default function TabsApp() {
  const [activeTabId, setActiveTabId] = useState(tabs[0].id)

  function handleKeyDown(e: React.KeyboardEvent, index: number) {
    let nextIndex: number | null = null

    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length
    }

    if (nextIndex !== null) {
      e.preventDefault()
      setActiveTabId(tabs[nextIndex].id)

      const tabList = (e.currentTarget as HTMLElement).parentElement
      const buttons = tabList?.querySelectorAll<HTMLElement>('[role="tab"]')
      buttons?.[nextIndex]?.focus()
    }
  }

  return (
    <div className={styles.container}>
      <h2>Tabs Panel</h2>

      <div role="tablist" aria-label="Account sections" className={styles.tabList}>
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            role="tab"
            type="button"
            id={`tab-${tab.id}`}
            aria-selected={activeTabId === tab.id}
            aria-controls={`panel-${tab.id}`}
            tabIndex={activeTabId === tab.id ? 0 : -1}
            onClick={() => setActiveTabId(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={activeTabId === tab.id ? styles.tabActive : styles.tab}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab) => {
        const Component = tab.component

        return (
          <div
            key={tab.id}
            id={`panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            hidden={activeTabId !== tab.id}
            className={styles.panel}
          >
            <Suspense fallback={<p>Loading...</p>}>
              <Component />
            </Suspense>
          </div>
        )
      })}
    </div>
  )
}
