# String Algorithms

These tasks practise two pointers, a stack and a sliding window. Read each
character contract: ASCII normalization and Unicode code-point counting are
different choices.

| Order | Starter | APIs | Time | Additional space |
| --- | --- | --- | --- | --- |
| 1 | [isPalindrome.ts](isPalindrome.ts) | isPalindromePointers, isPalindromeReverse | O(n) | O(1) pointers / O(n) reverse |
| 2 | [validParentheses.ts](validParentheses.ts) | validParentheses | O(n) | O(n) |
| 3 | [longestSubstringWithoutRepeatingChars.ts](longestSubstringWithoutRepeatingChars.ts) | longestSubstringWithoutRepeatingChars | O(n) | O(min(n, alphabet size)) |
| 4 | [groupAnagrams.ts](groupAnagrams.ts) | groupAnagrams | O(C + 26n) | O(26g + n) |

Run from the repository root:

    node src/practice/check.mjs practice algorithms/strings/validParentheses
    node src/practice/check.mjs reference algorithms/strings/validParentheses

## Palindrome

Implement both named APIs. Ignore case and everything except ASCII letters
a-z and digits 0-9. An empty normalized string is a palindrome. This contract
does not claim language-aware Unicode normalization.

~~~ts
isPalindromePointers('Level!') // true
isPalindromeReverse('Was it a car or a cat I saw?') // true
isPalindromePointers('banana') // false
isPalindromeReverse('0P') // false
isPalindromePointers('!? ') // true
~~~

For the pointer version, skip ignored characters at each end without building a
normalized string. For the reverse version, normalize once and compare with a
reversed copy. Explain the different space costs.

## Valid Parentheses

Return true only when (), [] and {} are correctly matched and nested.
Empty input is valid. Return false for ANY other character, rather than silently
removing it. A close bracket needs a matching opener at the top of the stack;
balanced counts alone are insufficient.

~~~ts
validParentheses('()[]{}') // true
validParentheses('{[()]}') // true
validParentheses('([)]') // false
validParentheses('((())') // false
validParentheses(']') // false
validParentheses('(a)') // false
~~~

The earlier active file accidentally contained the sorted-array deduplication
prompt. That file and the original bracket attempt are preserved under
../attempts/legacy/strings/. This task now has the intended bracket contract.

## Longest Substring Without Repeating Characters

Return the length of the longest contiguous substring whose characters are all
distinct. Count Unicode code points using string iteration, not UTF-16 code
units. Combining sequences and grapheme clusters are outside this contract:
a visible glyph can consist of several code points. Empty input returns 0.
Spaces and punctuation count as characters.

~~~ts
longestSubstringWithoutRepeatingChars('abcabcbb') // 3
longestSubstringWithoutRepeatingChars('pwwkew') // 3
longestSubstringWithoutRepeatingChars('dvdf') // 3
longestSubstringWithoutRepeatingChars('abba') // 2
longestSubstringWithoutRepeatingChars('😀a😀b') // 3
~~~

Maintain a window with no duplicate and advance its left boundary when a
character repeats inside it. A repeat before the current window must not move
the boundary backward. Store last-seen code-point positions; do not repeatedly
rescan or copy each candidate substring.

## Group Anagrams

Implement `groupAnagrams(words): string[][]`. Inputs contain lowercase ASCII
letters a-z only; empty strings are valid. Two words are anagrams when their
character counts match. Do not normalize case or validate arbitrary Unicode.

~~~ts
groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])
// [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]
groupAnagrams(['', 'a', '', 'a']) // [['', ''], ['a', 'a']]
groupAnagrams([]) // []
~~~

Preserve groups in order of their first appearance and words in original order
within each group. Keep duplicate words. Return new outer/group arrays without
mutating input.

Use a 26-count canonical key whose boundaries are unambiguous, such as counts
joined with commas. A key based only on the set of letters loses multiplicity;
a key made by adding character codes can collide for different letter counts.
Sorting each word is a valid comparison approach, but the reference target uses
counts rather than sorting.

Here n is the word count, C the total character count and g the number of
groups. Target O(C + 26n) time, plus count serialization costs, and O(26g + n)
retained signatures/output references when count values fit ordinary machine
integers. Counting needs one temporary 26-entry array per current word.
String inputs are returned as their original values.

    node src/practice/check.mjs practice algorithms/strings/groupAnagrams
    node src/practice/check.mjs reference algorithms/strings/groupAnagrams
