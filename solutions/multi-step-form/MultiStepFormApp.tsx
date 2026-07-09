import { useState, useRef, type ComponentType } from 'react'
import PersonalInfoStep from './steps/PersonalInfoStep'
import PreferencesStep from './steps/PreferencesStep'
import ReviewStep from './steps/ReviewStep'
import type { FormData, StepHandle } from './types'
import styles from './MultiStepFormApp.module.css'

const steps = [
  { label: 'Personal Info', component: PersonalInfoStep },
  { label: 'Preferences', component: PreferencesStep },
  { label: 'Review', component: ReviewStep },
]

export default function MultiStepFormApp() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    role: '',
    interests: [],
  })

  const [currentStep, setCurrentStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const stepRef = useRef<StepHandle>(null)

  const isFirst = currentStep === 0
  const isLast = currentStep === steps.length - 1

  function goBack() {
    if (!isFirst) setCurrentStep((s) => s - 1)
  }

  function goNext() {
    if (stepRef.current?.validate()) {
      setCurrentStep((s) => s + 1)
    }
  }

  function handleSubmit() {
    if (stepRef.current?.validate()) {
      setSubmitted(true)
      console.log('Form submitted:', formData)
    }
  }

  function update<K extends keyof FormData>(key: K) {
    return (value: FormData[K]) => setFormData((prev) => ({ ...prev, [key]: value }))
  }

  if (submitted) {

    return (
      <div className={styles.success}>
        <h3>Submitted!</h3>

        <p>Thanks, {formData.name}. Check the console for the full payload.</p>

        <button type="button" onClick={() => { setSubmitted(false); setCurrentStep(0) }}>Start Over</button>
      </div>
    )
  }

  const StepComponent = steps[currentStep].component as ComponentType<Record<string, unknown>>
  const stepProps: Record<string, unknown> = {
    ref: stepRef,
    ...formData,
    onNameChange: update('name'),
    onEmailChange: update('email'),
    onRoleChange: update('role'),
    onInterestsChange: update('interests'),
  }

  return (
    <div className={styles.container}>
      <h2>Multi-Step Form</h2>

      <nav aria-label="Form progress" className={styles.steps}>
        {steps.map((step, i) => (
          <span
            key={i}
            aria-current={i === currentStep ? 'step' : undefined}
            className={
              i === currentStep ? styles.stepIndicatorActive
              : i < currentStep ? styles.stepIndicatorDone
              : styles.stepIndicator
            }
          >
            {i + 1}. {step.label}
          </span>
        ))}
      </nav>

      <div className={styles.body}>
        <StepComponent {...stepProps} />
      </div>

      <div className={styles.nav}>
        <button type="button" onClick={goBack} disabled={isFirst}>
          Back
        </button>

        {isLast ? (
          <button type="button" onClick={handleSubmit} style={{ fontWeight: 'bold' }}>Submit</button>
        ) : (
          <button type="button" onClick={goNext}>Next</button>
        )}
      </div>
    </div>
  )
}
