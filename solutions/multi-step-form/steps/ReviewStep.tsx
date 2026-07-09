import { forwardRef, useImperativeHandle } from 'react'
import type { FormData, StepHandle } from '../types'
import styles from './FormStep.module.css'

const ReviewStep = forwardRef<StepHandle, FormData>(
  function ReviewStep({ name, email, role, interests }, ref) {
    useImperativeHandle(ref, () => ({
      validate: () => true,
    }))

    return (
      <div>
        <h3>Review Your Information</h3>

        <dl className={styles.review}>
          <dt className={styles.reviewLabel}>Name</dt>
          <dd className={styles.reviewValue}>{name || '—'}</dd>

          <dt className={styles.reviewLabel}>Email</dt>
          <dd className={styles.reviewValue}>{email || '—'}</dd>

          <dt className={styles.reviewLabel}>Role</dt>
          <dd className={styles.reviewValue}>{role || '—'}</dd>

          <dt className={styles.reviewLabel}>Interests</dt>
          <dd className={styles.reviewValue}>{interests.length ? interests.join(', ') : '—'}</dd>
        </dl>
      </div>
    )
  },
)

export default ReviewStep
