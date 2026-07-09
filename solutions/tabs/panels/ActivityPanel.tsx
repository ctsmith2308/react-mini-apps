import styles from './ActivityPanel.module.css'

const activities = [
  { id: 1, action: 'Logged in', time: '2 minutes ago' },
  { id: 2, action: 'Updated profile', time: '1 hour ago' },
  { id: 3, action: 'Changed settings', time: '3 hours ago' },
  { id: 4, action: 'Created account', time: '2 days ago' },
]

export default function ActivityPanel() {
  return (
    <div>
      <h3>Activity Log</h3>

      <p><em>This tab was loaded lazily with React.lazy.</em></p>

      <ul className={styles.list}>
        {activities.map((item) => (
          <li key={item.id}>
            <strong>{item.action}</strong> — {item.time}
          </li>
        ))}
      </ul>
    </div>
  )
}
