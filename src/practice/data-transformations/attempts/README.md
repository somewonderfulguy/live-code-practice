# Earlier data-transformations Work

All 26 original files are preserved byte-for-byte in [legacy](legacy).
The manifest in that directory records original sizes and SHA-256 hashes.
Start with the [current practice guide](../README.md).

The original worksheets sometimes embedded fixtures or tests, contained deliberate
errors, or had unfinished references. They are historical work and are excluded
from focused checks. New practice and reference modules use explicit exports.

| Original file | Current module | Earlier role |
| --- | --- | --- |
| [buildUserDetails.attempt.ts](legacy/buildUserDetails.attempt.ts) | [buildUserDetails](../buildUserDetails.ts) | Practice attempt |
| [buildUserDetails.ts](legacy/buildUserDetails.ts) | [buildUserDetails](../buildUserDetails.ts) | Original worksheet / implementation |
| [buildUserPaymentsSummary.attempt.ts](legacy/buildUserPaymentsSummary.attempt.ts) | [buildUserPaymentsSummary](../buildUserPaymentsSummary.ts) | Practice attempt |
| [buildUserPaymentsSummary.ts](legacy/buildUserPaymentsSummary.ts) | [buildUserPaymentsSummary](../buildUserPaymentsSummary.ts) | Original worksheet / implementation |
| [collectIds.attempt.ts](legacy/collectIds.attempt.ts) | [collectIds](../collectIds.ts) | Practice attempt |
| [collectIds.ts](legacy/collectIds.ts) | [collectIds](../collectIds.ts) | Original worksheet / implementation |
| [countOrdersByStatus.attempt.ts](legacy/countOrdersByStatus.attempt.ts) | [countOrdersByStatus](../countOrdersByStatus.ts) | Practice attempt |
| [countOrdersByStatus.ts](legacy/countOrdersByStatus.ts) | [countOrdersByStatus](../countOrdersByStatus.ts) | Original worksheet / implementation |
| [dedupeBy.resolved.ts](legacy/dedupeBy.resolved.ts) | [dedupeBy](../dedupeBy.ts) | Reference experiment |
| [dedupeBy.ts](legacy/dedupeBy.ts) | [dedupeBy](../dedupeBy.ts) | Original worksheet / implementation |
| [filterProducts.attempt.ts](legacy/filterProducts.attempt.ts) | [filterProducts](../filterProducts.ts) | Practice attempt |
| [filterProducts.ts](legacy/filterProducts.ts) | [filterProducts](../filterProducts.ts) | Original worksheet / implementation |
| [findUsersWithoutOrders.attempt.ts](legacy/findUsersWithoutOrders.attempt.ts) | [findUsersWithoutOrders](../findUsersWithoutOrders.ts) | Practice attempt |
| [findUsersWithoutOrders.ts](legacy/findUsersWithoutOrders.ts) | [findUsersWithoutOrders](../findUsersWithoutOrders.ts) | Original worksheet / implementation |
| [findUsersWithPosts.attempt.ts](legacy/findUsersWithPosts.attempt.ts) | [findUsersWithPosts](../findUsersWithPosts.ts) | Practice attempt |
| [findUsersWithPosts.ts](legacy/findUsersWithPosts.ts) | [findUsersWithPosts](../findUsersWithPosts.ts) | Original worksheet / implementation |
| [mergeUsersWithProfiles.resolved.ts](legacy/mergeUsersWithProfiles.resolved.ts) | [mergeUsersWithProfiles](../mergeUsersWithProfiles.ts) | Reference experiment |
| [mergeUsersWithProfiles.ts](legacy/mergeUsersWithProfiles.ts) | [mergeUsersWithProfiles](../mergeUsersWithProfiles.ts) | Original worksheet / implementation |
| [normalize.attempt.ts](legacy/normalize.attempt.ts) | [normalize](../normalize.ts) | Practice attempt |
| [normalize.ts](legacy/normalize.ts) | [normalize](../normalize.ts) | Original worksheet / implementation |
| [paginate.attempt.ts](legacy/paginate.attempt.ts) | [paginate](../paginate.ts) | Practice attempt |
| [paginate.ts](legacy/paginate.ts) | [paginate](../paginate.ts) | Original worksheet / implementation |
| [sortUsers.resolved.ts](legacy/sortUsers.resolved.ts) | [sortUsers](../sortUsers.ts) | Reference experiment |
| [sortUsers.ts](legacy/sortUsers.ts) | [sortUsers](../sortUsers.ts) | Original worksheet / implementation |
| [uniqueByEmail.attempt.ts](legacy/uniqueByEmail.attempt.ts) | [uniqueByEmail](../uniqueByEmail.ts) | Practice attempt |
| [uniqueByEmail.ts](legacy/uniqueByEmail.ts) | [uniqueByEmail](../uniqueByEmail.ts) | Original worksheet / implementation |

Before resetting a future attempt, save it here under a distinct dated name.
Do not overwrite the legacy snapshots or treat the presence of an attempt as
evidence that its current practice check passes.
