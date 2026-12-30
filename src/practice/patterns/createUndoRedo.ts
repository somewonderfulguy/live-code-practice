export type UndoRedoManager<T> = {
  getCurrent(): T
  set(value: T): void
  undo(): T
  redo(): T
}

/**
 * Track a current value and let the caller move backward and forward through
 * its history. Start at `initialValue` with no past or future entries.
 *
 * - `getCurrent()` reads the current value without changing history.
 * - `set(value)` saves the current state, switches to the new value and
 *   discards all redo entries. Record a step even if the value is unchanged.
 * - `undo()` moves back one step and `redo()` moves forward one step. Both
 *   return the resulting current value. At either boundary, stay in place.
 * - Keep values by reference. Callers supply immutable snapshots. Treat
 *   `undefined` and other falsy values as valid states.
 *
 * @example
 * ```ts
 * const draft = createUndoRedo('A')
 * draft.undo()       // 'A'
 * draft.set('B')
 * draft.set('C')
 * draft.undo()       // 'B'
 * draft.redo()       // 'C'
 * draft.undo()       // 'B'
 * draft.set('D')     // Discard the future state 'C'
 * draft.redo()       // 'D'
 * draft.getCurrent() // 'D'
 * ```
 *
 * @remarks
 * Aim for O(1) per operation and O(h) space for h retained history entries.
 */
export function createUndoRedo<T>(_initialValue: T): UndoRedoManager<T> {
  throw new Error('TODO: implement createUndoRedo')
}

// Check your work with `node src/practice/check.mjs practice patterns/createUndoRedo`.
