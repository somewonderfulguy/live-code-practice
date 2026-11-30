export type UndoRedoManager<T> = {
  getCurrent(): T
  set(value: T): void
  undo(): T
  redo(): T
}

// Values are stored by reference; this is history management, not deep cloning.
export function createUndoRedo<T>(initialValue: T): UndoRedoManager<T> {
  const past: T[] = []
  const future: T[] = []
  let current = initialValue
  return {
    getCurrent: () => current,
    set(value) {
      past.push(current)
      current = value
      future.length = 0
    },
    undo() {
      if (past.length) {
        future.push(current)
        current = past.pop() as T
      }
      return current
    },
    redo() {
      if (future.length) {
        past.push(current)
        current = future.pop() as T
      }
      return current
    },
  }
}
