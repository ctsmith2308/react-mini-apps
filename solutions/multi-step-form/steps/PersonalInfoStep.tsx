import { useState, forwardRef, useImperativeHandle } from 'react'
import type { StepHandle } from '../types'
import styles from './FormStep.module.css'

interface PersonalInfoStepProps {
  name: string
  email: string
  onNameChange: (v: string) => void
  onEmailChange: (v: string) => void
}

const PersonalInfoStep = forwardRef<StepHandle, PersonalInfoStepProps>(
  function PersonalInfoStep({ name, email, onNameChange, onEmailChange }, ref) {
    const [errors, setErrors] = useState<Record<string, string>>({})

    useImperativeHandle(ref, () => ({
      validate(): boolean {
        const next: Record<string, string> = {}

        if (!name.trim()) next.name = 'Name is required'
        if (!email.trim()) {
          next.email = 'Email is required'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          next.email = 'Enter a valid email address'
        }

        setErrors(next)

        return Object.keys(next).length === 0
      },
    }))

    return (
      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Personal Information</legend>

        <div className={styles.field}>
          <label htmlFor="personal-name">Full Name</label>

          <input
            id="personal-name"
            type="text"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={errors.name ? styles.inputError : styles.input}
          />

          {errors.name && (
            <p id="name-error" role="alert" className={styles.error}>{errors.name}</p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="personal-email">Email</label>

          <input
            id="personal-email"
            type="email"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={errors.email ? styles.inputError : styles.input}
          />

          {errors.email && (
            <p id="email-error" role="alert" className={styles.error}>{errors.email}</p>
          )}
        </div>
      </fieldset>
    )
  },
)

export default PersonalInfoStep
