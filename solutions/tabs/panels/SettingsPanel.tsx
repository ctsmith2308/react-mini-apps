import { useState } from 'react'

export default function SettingsPanel() {
  const [notifications, setNotifications] = useState(true)
  const [language, setLanguage] = useState('en')

  return (
    <div>
      <h3>Settings</h3>

      <p><em>These settings also persist across tab switches.</em></p>

      <div style={{ marginBottom: 12 }}>
        <label>
          <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />
          {' '}Enable notifications
        </label>
      </div>

      <div style={{ marginBottom: 12 }}>
        <label htmlFor="settings-lang">Language </label>

        <select id="settings-lang" value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="en">English</option>
          <option value="es">Spanish</option>
          <option value="fr">French</option>
        </select>
      </div>

      <p>Current: notifications={String(notifications)}, language={language}</p>
    </div>
  )
}
