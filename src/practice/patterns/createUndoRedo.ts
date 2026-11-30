// Task: implement an undo/redo manager. See README.md for the complete contract.
export type UndoRedoManager<T> = {
  getCurrent(): T
  set(value: T): void
  undo(): T
  redo(): T
}

export function createUndoRedo<T>(_initialValue: T): UndoRedoManager<T> {
  throw new Error('TODO: implement createUndoRedo')
}
