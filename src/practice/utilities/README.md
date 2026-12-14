# Utility Practice

Practise clearly bounded helpers with typed starters, runnable references and
behavioral checks. Existing attempts and earlier implementations are preserved
byte-for-byte in [attempts/legacy](attempts/legacy).

## Recommended Order

| Order | Practice file | Main idea |
| --- | --- | --- |
| 1 | [debounce.ts](debounce.ts) | Trailing execution, cancellation, arguments and this |
| 2 | [deepClone.ts](deepClone.ts) | Cloning a bounded data graph and preserving cycles |
| 3 | [deepEqual.ts](deepEqual.ts) | Structural comparison, own keys and cyclic pairs |
| 4 | [getTypeTag.ts](getTypeTag.ts) | Read a JavaScript type tag without `typeof` |

For a quick interview warm-up, try the [three object conversion drills](#object-conversion-drills).

Read the contract, implement the starter, run a focused check, explain the
decisions, then compare with `.resolved.ts` and retry later. Run from the
repository root with dependencies installed:

```bash
node src/practice/check.mjs practice utilities/debounce
node src/practice/check.mjs reference utilities/debounce
node src/practice/check.mjs reference utilities
```

The checker strictly type-checks the selected implementation before exercising
it. A reference pass validates the example, not your personal completion.
Fresh starters intentionally fail their behavioral checks. Timer cases use a
controlled clock so they do not depend on wall-clock sleeps.

## 1. Trailing Debounce

Implement `debounce(fn, wait = 0)`. A call schedules fn after wait milliseconds.
Each new call cancels and replaces the pending call. Only the latest arguments
and latest `this` are delivered. The wrapper returns void.

```text
wait = 10
call A at t=0, call B at t=5 → only B runs at t=15
```

Attach `cancel()` to drop pending execution. Cancellation is idempotent and the
wrapper remains reusable. Wait must be finite and nonnegative, otherwise throw
RangeError. With zero wait, execution is still scheduled rather than immediate.
A fired timer is no longer pending. Exceptions from the callback propagate
from its scheduled execution.

Target O(1) work per call and O(1) retained timer/argument state. This contract
has no leading execution, flush or maximum-wait option. Two old debounce
variants are preserved in the archive.

## 2. Deep Clone a Data Graph

Implement `deepClone(value)` for these values:

- Primitives are returned unchanged; functions retain identity.
- Dense or sparse arrays are new arrays with the same length and holes.
- Plain objects, including null-prototype dictionaries, are new objects with
  the same plain prototype.
- Own enumerable string and symbol data properties are recursively cloned.
- Date values are new Dates with the same timestamp, including invalid Dates.
- Cycles and repeated references retain the same relationships in the clone.

For example, changing a cloned nested array must not mutate the original.
If `original.self === original`, then `clone.self === clone`.

Map, Set, RegExp, class instances and accessor properties are outside the
contract; reject encountered unsupported objects/accessors with TypeError.
Non-enumerable properties and property-descriptor flags are not copied.
Dates are treated as timestamp values; custom Date properties and subclasses
are outside the exercise. This is not a universal replacement for a platform
clone API.

Use a WeakMap to remember visited objects. Support an own property called
`__proto__` without modifying the result's prototype. Target O(n) work and
retained auxiliary/output space in the number of visited values and properties.
The recursion stack also depends on depth; arbitrarily deep inputs are outside
the exercise.

## 3. Deep Equality for the Same Data Domain

Implement `deepEqual(left, right)`:

- Primitive comparison follows Object.is: NaN equals NaN; +0 differs from -0.
- Functions and unsupported object types compare equal only by identity.
- Arrays require matching length, holes, key sets and values in order.
- Plain objects require matching prototypes and own enumerable string/symbol
  data properties. Property order does not matter.
- Date timestamps compare with Object.is, so two invalid Dates compare equal.
- Different objects with accessor properties are outside the comparison domain
  and should compare false; identical references still compare true.
- Cycles must terminate. Compare visited object pairs rather than one global
  set of already-seen objects.

Structural equality ignores sharing topology: one shared subobject may equal
two independent equal subobjects. Likewise, different cyclic graphs can have
the same recursively observed structure. This exercise is not a graph
isomorphism test.

Target O(number of visited pairs and their properties) time and auxiliary space;
a simple O(n) claim is too broad for arbitrary cyclic graphs. Compare a sparse
array with `[undefined]`, an absent key with an explicitly undefined key, and
objects with different symbol keys.

## 4. Get a JavaScript Type Tag Without `typeof`

Implement `getTypeTag(value)`. Return the label from JavaScript's built-in
object string representation. For example, `"[object Array]"` yields `"Array"`.

```js
getTypeTag(42)         // "Number"
getTypeTag("hello")    // "String"
getTypeTag(null)       // "Null"
getTypeTag(undefined)  // "Undefined"
getTypeTag([])         // "Array"
getTypeTag({})         // "Object"
getTypeTag(new Date()) // "Date"
```

<details>
<summary>Solution and when to use it</summary>

```js
function getTypeTag(value) {
  return Object.prototype.toString.call(value).slice(8, -1)
}
```

Calling the method directly from `Object.prototype` also works for `null`,
`undefined`, and objects with their own `toString` method. The slice removes
the `"[object "` prefix and the closing bracket.

An object can supply its own label through `Symbol.toStringTag`. For example,
`getTypeTag({ [Symbol.toStringTag]: "Array" })` returns `"Array"`, even though
`Array.isArray` returns `false` for that object. Use `Array.isArray(value)` to
check for an array and `value === null` to check for `null`.

</details>

## Object Conversion Drills

Predict the result before opening each answer. First identify the primitive
the object produces, then apply the operator.

| Hint | Examples | Ordinary objects try |
| --- | --- | --- |
| `"string"` | `String(obj)`, `cache[obj]` | `toString()` then `valueOf()` |
| `"number"` | `Number(obj)`, `+obj`, `obj - 1`, `obj < 5` | `valueOf()` then `toString()` |
| `"default"` | `obj + 1`, `obj == 1` | `valueOf()` then `toString()` |

The first primitive wins. If both methods fail to produce one, JavaScript
throws `TypeError`. A `[Symbol.toPrimitive](hint)` method takes priority over
both and must return a primitive. The hint is a preference. A truthiness check
like `if (obj)` skips these methods.

### 1. Why do these totals differ?

```js
const qty = { toString: () => "12" }
qty + 1
qty - 1
```

<details>
<summary>Show answer</summary>

The inherited `valueOf()` returns the object itself, so both expressions fall
back to `"12"`. Addition concatenates to give `"121"`. Subtraction converts
the string to a number and gives `11`.

</details>

### 2. What does the cache return?

```js
const cache = {}
const a = { id: 1 }
const b = { id: 2 }
cache[a] = "Alice"
cache[b] = "Bob"
cache[a]
```

<details>
<summary>Show answer</summary>

`"Bob"`. Both keys become `"[object Object]"`, so the second write overwrites
the first. Use `cache[a.id]` and `cache[b.id]` for ID-based lookup, or a
`Map` to key by object identity.

</details>

### 3. Which expression adds a millisecond?

```js
const d = new Date(1000)
d - 1
d + 1
d.getTime() + 1
```

<details>
<summary>Show answer</summary>

The results are `999`, `d.toString() + "1"`, and `1001`. Subtraction requests
a number. With binary `+`, a Date treats the default hint as a request for a
string. For a new Date one millisecond later, use `new Date(d.getTime() + 1)`.

</details>

Source · [Object to primitive conversion](https://javascript.info/object-toprimitive)

## Earlier Helpers and Duplicates

| Earlier file | Canonical task |
| --- | --- |
| `debounce.ts`, `debounce2.ts` | [Trailing debounce](debounce.ts) |
| `createObserver.ts` | [Observer and topic pub/sub](../patterns/observer.ts) |
| `throttle.ts` | [Leading-only throttle](../patterns/throttle.ts) |
| `useDebounce.ts` | [React debounce hook](../react/useDebounce.ts) |
| `deepEqual.js` | [Typed deep equality](deepEqual.ts) |
| `deepClone.ts`, related attempt files | [Typed graph clone](deepClone.ts) |

The originals and all attempt files are in the archive. Canonical helper tasks
are kept in one place so repeated versions can be compared without confusing
a completed historical implementation with the current practice task.
