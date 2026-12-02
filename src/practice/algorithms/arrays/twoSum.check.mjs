import assert from 'node:assert/strict'

export default { test({ twoSum }) {
  for (const [numbers, target, expected] of [
    [[2, 7, 11, 15], 9, [0, 1]],
    [[1, 2, 3, 4], 5, [1, 2]],
    [[2, 2, 3], 5, [0, 2]],
    [[3, 3], 6, [0, 1]],
    [[0, 0], 0, [0, 1]],
    [[0, 4, 0], 0, [0, 2]],
    [[-3, 4, 3, 90], 0, [0, 2]],
    [[3], 6, null],
    [[1, 2, 3], 7, null],
    [[], 0, null],
    [[Number.MAX_SAFE_INTEGER - 1, 1], Number.MAX_SAFE_INTEGER, [0, 1]],
  ]) {
    const input = Object.freeze([...numbers])
    assert.deepEqual(twoSum(input, target), expected, `${JSON.stringify(numbers)} -> ${target}`)
    assert.deepEqual(input, numbers, 'input must remain unchanged')
  }

  // A deliberately quadratic oracle checks pair ordering and duplicate handling.
  function bruteForce(numbers, target) {
    for (let second = 1; second < numbers.length; second++) {
      for (let first = 0; first < second; first++) {
        if (numbers[first] + numbers[second] === target) return [first, second]
      }
    }
    return null
  }
  function visit(numbers) {
    const input = Object.freeze([...numbers])
    for (let target = -4; target <= 4; target++) {
      assert.deepEqual(twoSum(input, target), bruteForce(input, target), `${JSON.stringify(input)} -> ${target}`)
    }
    if (numbers.length === 4) return
    for (const value of [-2, -1, 0, 1, 2]) visit([...numbers, value])
  }
  visit([])
} }
