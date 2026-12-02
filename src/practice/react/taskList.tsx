import type { ReactElement } from 'react'

export type Task = { id: string; title: string; completed: boolean }
export type TaskListProps = { initialTasks?: readonly Task[] }

// First build add/toggle/delete and filters. Then add inline editing and derive
// the summary from the task state. Keep stable IDs and never mutate initialTasks.
export function TaskList(_props: TaskListProps): ReactElement {
  throw new Error('TODO: implement TaskList')
}
