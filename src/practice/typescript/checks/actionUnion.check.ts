import type { Actions, TaggedByKey, Action } from '@exercise/actionUnion'
import type { Equal, Expect } from './assertions'

export type ActionUnionCases = [
  Expect<Equal<keyof TaggedByKey, keyof Actions>>,
  Expect<Equal<TaggedByKey['logout']['type'], 'logout'>>,
  Expect<Equal<TaggedByKey['logout']['reason'], string>>,
  Expect<Equal<Action['type'], keyof Actions>>,
  Expect<Equal<Extract<Action, { type: 'update' }>['data'], unknown>>,
]

declare function dispatch(action: Action): void

dispatch({ type: 'login', username: 'Ada', password: 'example' })
dispatch({ type: 'logout', reason: 'timeout' })
dispatch({ type: 'update', id: '42', data: { active: true } })
// @ts-expect-error A logout payload cannot accompany the login tag.
dispatch({ type: 'login', reason: 'timeout' })
// @ts-expect-error An update requires its data field.
dispatch({ type: 'update', id: '42' })

declare const action: Action
if (action.type === 'login') {
  const username: string = action.username
  // @ts-expect-error The login branch has no logout reason.
  action.reason
}
