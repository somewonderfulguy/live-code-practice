import type { ReactElement } from 'react'

export type Task = { id: string; title: string; completed: boolean }
export type TaskListProps = { initialTasks?: readonly Task[] }

/**
 * Build an editable, filterable task list. Seed local state from `initialTasks`
 * only on mount (default `[]`). Update tasks immutably. Keep the original
 * array and objects untouched.
 *
 * - Use a `New task` input and an `Add task` submit button. Trim the title
 *   and ignore blank submissions. Add an incomplete task, then clear the
 *   input. Give new tasks unique, stable IDs even after deletions.
 * - Render a list labeled `Tasks`. Key each row by ID. Give it a checkbox
 *   named `Complete <title>` and buttons named `Edit <title>` and
 *   `Delete <title>`. The checkbox toggles completion.
 * - Edit one row at a time in a form. Prefill `Edit task` with its title.
 *   `Save edit` trims and saves a nonblank draft. A blank draft stays open
 *   and leaves the task unchanged. `Cancel edit`, editing another row or
 *   deleting the edited row discards the current draft.
 * - Filter with a `Show tasks` select offering `all` (default), `active` and
 *   `completed`. When no tasks match, show `No tasks found.` with role `status`.
 * - Derive the visible rows and a `Task summary` output during render.
 *   Count all tasks, including those hidden by the filter.
 *
 * @example
 * ```tsx
 * <TaskList initialTasks={[
 *   { id: 'a', title: 'Read', completed: false },
 *   { id: 'b', title: 'Ship', completed: true },
 * ]} />
 * // Select "active". Only Read is visible. The summary is "1 of 2 completed".
 * // Check "Complete Read". Show "No tasks found." and "2 of 2 completed".
 * ```
 *
 * @remarks
 * Aim for O(n) rendering, filtering and list updates with O(n) task storage.
 */
export function TaskList(_props: TaskListProps): ReactElement {
  throw new Error('TODO: implement TaskList')
}

// Check your work with `node src/practice/check.mjs practice react/taskList`.
