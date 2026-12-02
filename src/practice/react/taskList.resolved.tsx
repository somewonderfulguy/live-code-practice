import { useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'

export type Task = { id: string; title: string; completed: boolean }
export type TaskListProps = { initialTasks?: readonly Task[] }
type Filter = 'all' | 'active' | 'completed'

export function TaskList({ initialTasks = [] }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>(() => initialTasks.map((task) => ({ ...task })))
  const [newTitle, setNewTitle] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState('')
  const nextId = useRef(0)
  const idPrefix = useId()

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const title = newTitle.trim()
    if (!title) return
    const currentIds = new Set(tasks.map((task) => task.id))
    let id: string
    do { id = `${idPrefix}-${nextId.current++}` } while (currentIds.has(id))
    setTasks((current) => [...current, { id, title, completed: false }])
    setNewTitle('')
  }

  function saveEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const title = draft.trim()
    if (!title) return
    setTasks((current) => current.map((task) => task.id === editingId ? { ...task, title } : task))
    setEditingId(null)
    setDraft('')
  }

  function deleteTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id))
    if (editingId === id) {
      setEditingId(null)
      setDraft('')
    }
  }

  const visibleTasks = tasks.filter((task) => filter === 'all' || (filter === 'completed' ? task.completed : !task.completed))
  const completedCount = tasks.filter((task) => task.completed).length

  return <section aria-label="Task list">
    <form onSubmit={addTask}>
      <label>New task <input value={newTitle} onChange={(event) => setNewTitle(event.target.value)} /></label>
      <button type="submit">Add task</button>
    </form>
    <label>Show tasks <select value={filter} onChange={(event) => setFilter(event.target.value as Filter)}>
      <option value="all">All</option>
      <option value="active">Active</option>
      <option value="completed">Completed</option>
    </select></label>
    <output aria-label="Task summary">{completedCount} of {tasks.length} completed</output>
    <ul aria-label="Tasks">{visibleTasks.map((task) => <li key={task.id}>
      <label><input type="checkbox" checked={task.completed} aria-label={`Complete ${task.title}`}
        onChange={() => setTasks((current) => current.map((item) => item.id === task.id ? { ...item, completed: !item.completed } : item))} />{task.title}</label>
      {editingId === task.id ? <form onSubmit={saveEdit}>
        <label>Edit task <input value={draft} onChange={(event) => setDraft(event.target.value)} /></label>
        <button type="submit">Save edit</button>
        <button type="button" onClick={() => { setEditingId(null); setDraft('') }}>Cancel edit</button>
      </form> : <button type="button" aria-label={`Edit ${task.title}`} onClick={() => { setEditingId(task.id); setDraft(task.title) }}>Edit</button>}
      <button type="button" aria-label={`Delete ${task.title}`} onClick={() => deleteTask(task.id)}>Delete</button>
    </li>)}</ul>
    {!visibleTasks.length && <p role="status">No tasks found.</p>}
  </section>
}
