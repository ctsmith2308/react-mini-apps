import { useState, forwardRef, useImperativeHandle } from 'react'
import type { StepHandle } from '../types'
import styles from './FormStep.module.css'

const interestOptions = ['Frontend', 'Backend', 'DevOps', 'Design', 'Data']

interface PreferencesStepProps {
  role: string
  interests: string[]
  onRoleChange: (v: string) => void
  onInterestsChange: (v: string[]) => void
}

const PreferencesStep = forwardRef<StepHandle, PreferencesStepProps>(
  function PreferencesStep({ role, interests, onRoleChange, onInterestsChange }, ref) {
    const [errors, setErrors] = useState<Record<string, string>>({})

    useImperativeHandle(ref, () => ({
      validate(): boolean {
        const next: Record<string, string> = {}
        if (!role) next.role = 'Please select a role'
        if (interests.length === 0) next.interests = 'Select at least one interest'

        setErrors(next)

        return Object.keys(next).length === 0
      },
    }))

    function toggleInterest(interest: string) {
      if (interests.includes(interest)) {
        onInterestsChange(interests.filter((i) => i !== interest))
      } else {
        onInterestsChange([...interests, interest])
      }
    }

    return (

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Preferences</legend>

        <div className={styles.field}>
          <label htmlFor="pref-role">Role</label>

          <select
            id="pref-role"
            value={role}
            onChange={(e) => onRoleChange(e.target.value)}
            aria-invalid={!!errors.role}
            aria-describedby={errors.role ? 'role-error' : undefined}
            className={styles.input}
          >
            <option value="" disabled>Choose a role</option>
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
            <option value="manager">Manager</option>
          </select>

          {errors.role && (
            <p id="role-error" role="alert" className={styles.error}>{errors.role}</p>
          )}
        </div>

        <div className={styles.field}>
          <span id="interests-label">Interests</span>

          <div
            role="group"
            aria-labelledby="interests-label"
            aria-describedby={errors.interests ? 'interests-error' : undefined}
            className={styles.checkboxGroup}
          >
            {interestOptions.map((opt) => (
              <label key={opt} className={styles.checkboxLabel}>
                <input type="checkbox" checked={interests.includes(opt)} onChange={() => toggleInterest(opt)} />
                {opt}
              </label>
            ))}
          </div>

          {errors.interests && (
            <p id="interests-error" role="alert" className={styles.error}>{errors.interests}</p>
          )}
        </div>
      </fieldset>
    )
  },
)

export default PreferencesStep
