# Recursion Practice

The earlier factorial/fibonacci files were empty. These are now small, explicit
recursion exercises. Both APIs return number and reject inputs beyond their
stated safe-integer domain with RangeError. Do not silently round or clamp.

| Order | Starter | API | Time | Additional space |
| --- | --- | --- | --- | --- |
| 1 | [factorial.ts](factorial.ts) | factorial | O(n) | O(n) call stack |
| 2 | [fibonacci.ts](fibonacci.ts) | fibonacci | O(n) memoized | O(n) memo and stack |

    node src/practice/check.mjs practice algorithms/recursion/factorial
    node src/practice/check.mjs reference algorithms/recursion/fibonacci

## Factorial

Recursively compute n! = n * (n-1) * ... * 1, with 0! = 1. Accept integer n
from 0 through 18. Reject negative, fractional, non-finite and larger input.
The bound keeps the exact result within Number.MAX_SAFE_INTEGER.

~~~ts
factorial(0) // 1
factorial(1) // 1
factorial(5) // 120
factorial(18) // 6402373705728000
factorial(-1) // throws RangeError
~~~

Explain the base case and why each recursive call approaches it. A loop is a
valid alternative to discuss after practising the requested recursive version.

## Fibonacci

Use F(0)=0, F(1)=1 and F(n)=F(n-1)+F(n-2). Accept integer n from 0 through
78, the largest index with a safe-integer result. Reject other inputs with
RangeError. Use memoized recursion for the O(n) target; create memo state per
call so calls remain independent.

~~~ts
fibonacci(0) // 0
fibonacci(2) // 1
fibonacci(10) // 55
fibonacci(78) // 8944394323791464
fibonacci(79) // throws RangeError
~~~

Naive double recursion repeats the same subproblems and grows exponentially.
Explain how memoization changes that. An iterative two-value version uses O(1)
auxiliary space and is a useful comparison, not the requested recursive starter.
Even valid recursion uses stack frames; arbitrary-depth recursion is not free.
