import assert from 'node:assert/strict'

export default { test({ groupAnagrams }) {
  for (const [words, expected] of [
    [[], []],
    [['eat', 'tea', 'tan', 'ate', 'nat', 'bat'], [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]],
    [['abb', 'bab', 'aab', 'baa', 'bba'], [['abb', 'bab', 'bba'], ['aab', 'baa']]],
    [['', 'a', '', 'a'], [['', ''], ['a', 'a']]],
    [['ab', 'c', 'a', 'bc'], [['ab'], ['c'], ['a'], ['bc']]],
    [['z', 'z', 'y', 'z'], [['z', 'z', 'z'], ['y']]],
    [['a' + 'b'.repeat(11), 'a'.repeat(11) + 'b'], [['a' + 'b'.repeat(11)], ['a'.repeat(11) + 'b']]],
    [['az', 'za', 'aa', 'zz'], [['az', 'za'], ['aa'], ['zz']]],
  ]) {
    const input = Object.freeze([...words])
    const result = groupAnagrams(input)
    assert.deepEqual(result, expected, JSON.stringify(words))
    assert.deepEqual(input, words, 'input order and entries must remain unchanged')
  }

  const longA = 'a'.repeat(10_000) + 'b'
  const longB = 'b' + 'a'.repeat(10_000)
  const different = 'a'.repeat(9_999) + 'bb'
  assert.deepEqual(groupAnagrams(Object.freeze([longA, different, longB])), [[longA, longB], [different]])

  const result = groupAnagrams(['ab', 'ba', 'x'])
  result[0].push('changed')
  assert.deepEqual(result[1], ['x'], 'groups must not share the same output array')
} }
