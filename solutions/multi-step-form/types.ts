export interface FormData {
  name: string
  email: string
  role: string
  interests: string[]
}

export interface StepHandle {
  validate: () => boolean
}
