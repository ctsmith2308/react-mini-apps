import { useState } from 'react'
import styles from './ProfilePanel.module.css'

export default function ProfilePanel() {
  const [name, setName] = useState('')
  const [bio, setBio] = useState('')

  return (
    <div>
      <h3>Profile</h3>

      <p><em>Fill this out, switch tabs, and come back — state is preserved by the parent's conditional rendering pattern.</em></p>

      <div className={styles.field}>
        <label htmlFor="profile-name">Display Name</label>

        <input id="profile-name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div className={styles.field}>
        <label htmlFor="profile-bio">Bio</label>

        <textarea id="profile-bio" value={bio} onChange={(e) => setBio(e.target.value)} rows={3} />
      </div>

      {name && <p>Preview: <strong>{name}</strong> — {bio || 'No bio yet'}</p>}
    </div>
  )
}
