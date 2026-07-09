export interface Todo {
  id: string
  description: string
  completed: boolean
  createdAt: number
}

export type FilterStatus = 'all' | 'completed' | 'pending'
