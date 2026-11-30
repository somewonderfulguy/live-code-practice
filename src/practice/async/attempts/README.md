# Earlier async Work

All 10 original files are preserved byte-for-byte in [legacy](legacy).
The manifest in that directory records original sizes and SHA-256 hashes.
Start with the [current practice guide](../README.md).

The original worksheets sometimes embedded fixtures or tests, contained deliberate
errors, or had unfinished references. They are historical work and are excluded
from focused checks. New practice and reference modules use explicit exports.

| Original file | Current module | Earlier role |
| --- | --- | --- |
| [limitConcurrency.attempt.ts](legacy/limitConcurrency.attempt.ts) | [limitConcurrency](../limitConcurrency.ts) | Practice attempt |
| [limitConcurrency.ts](legacy/limitConcurrency.ts) | [limitConcurrency](../limitConcurrency.ts) | Original worksheet / implementation |
| [mapLimit.attempt.ts](legacy/mapLimit.attempt.ts) | [mapLimit](../mapLimit.ts) | Practice attempt |
| [mapLimit.ts](legacy/mapLimit.ts) | [mapLimit](../mapLimit.ts) | Original worksheet / implementation |
| [promiseAllSettled.resolved.ts](legacy/promiseAllSettled.resolved.ts) | [promiseAllSettled](../promiseAllSettled.ts) | Reference experiment |
| [promiseAllSettled.ts](legacy/promiseAllSettled.ts) | [promiseAllSettled](../promiseAllSettled.ts) | Original worksheet / implementation |
| [retry.resolved.ts](legacy/retry.resolved.ts) | [retry](../retry.ts) | Reference experiment |
| [retry.ts](legacy/retry.ts) | [retry](../retry.ts) | Original worksheet / implementation |
| [withTimeout.resolved.ts](legacy/withTimeout.resolved.ts) | [withTimeout](../withTimeout.ts) | Reference experiment |
| [withTimeout.ts](legacy/withTimeout.ts) | [withTimeout](../withTimeout.ts) | Original worksheet / implementation |

Before resetting a future attempt, save it here under a distinct dated name.
Do not overwrite the legacy snapshots or treat the presence of an attempt as
evidence that its current practice check passes.
