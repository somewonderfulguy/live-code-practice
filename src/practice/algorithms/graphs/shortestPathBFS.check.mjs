import assert from 'node:assert/strict'

const makeGraph = (entries) => new Map(entries.map(([vertex, neighbors]) => [vertex, Object.freeze([...neighbors])]))

export default {
  test({ shortestPathBFS: run }) {
    // DFS following the first branch finds a longer path. BFS must find the
    // two-edge route even though that branch is listed second.
    const graph = makeGraph([
      ['start', ['long', 'short']], ['long', ['middle']],
      ['middle', ['target']], ['short', ['target']], ['target', []],
    ])
    const before = [...graph].map(([vertex, neighbors]) => [vertex, neighbors, [...neighbors]])
    assert.deepEqual(run(graph, 'start', 'target'), ['start', 'short', 'target'])
    assert.equal(run(graph, 'target', 'start'), null, 'directed edges do not imply a reverse edge')
    assert.deepEqual(run(graph, 'start', 'start'), ['start'])
    assert.deepEqual(run(graph, 'target', 'target'), ['target'], 'a known sink has a zero-edge path to itself')
    assert.equal(run(graph, 'missing', 'target'), null)
    assert.equal(run(graph, 'start', 'missing'), null)
    assert.equal(run(graph, 'missing', 'missing'), null)
    assert.equal(graph.size, before.length)
    assert.deepEqual([...graph.keys()], before.map(([vertex]) => vertex), 'do not change graph keys or order')
    for (const [vertex, neighbors, values] of before) {
      assert.equal(graph.get(vertex), neighbors, 'do not replace neighbor arrays')
      assert.deepEqual(graph.get(vertex), values, 'do not mutate neighbor arrays')
    }

    const tied = makeGraph([
      ['a', ['b', 'c']], ['b', ['d', 'e']], ['c', ['e', 'd']],
      ['d', ['target']], ['e', ['target']], ['target', []],
    ])
    assert.deepEqual(run(tied, 'a', 'target'), ['a', 'b', 'd', 'target'], 'use first discovery in neighbor order')
    const reordered = makeGraph([
      ['a', ['c', 'b']], ['b', ['d', 'e']], ['c', ['e', 'd']],
      ['d', ['target']], ['e', ['target']], ['target', []],
    ])
    assert.deepEqual(run(reordered, 'a', 'target'), ['a', 'c', 'e', 'target'])

    const cyclic = makeGraph([
      ['a', ['a', 'b', 'b']], ['b', ['a', 'c']], ['c', ['b', 'c']], ['isolated', []],
    ])
    assert.deepEqual(run(cyclic, 'a', 'c'), ['a', 'b', 'c'])
    assert.equal(run(cyclic, 'a', 'isolated'), null, 'cycles and duplicate edges must terminate')
    assert.equal(run(cyclic, 'isolated', 'a'), null)
    assert.deepEqual(run(makeGraph([['solo', ['solo']]]), 'solo', 'solo'), ['solo'])
    assert.equal(run(makeGraph([]), 'a', 'a'), null)
    assert.deepEqual(run(makeGraph([['', ['end']], ['end', []]]), '', 'end'), ['', 'end'], 'empty strings are valid vertex IDs')

    const undirected = makeGraph([
      ['left', ['middle']], ['middle', ['left', 'right']], ['right', ['middle']],
    ])
    assert.deepEqual(run(undirected, 'right', 'left'), ['right', 'middle', 'left'])
    const firstPath = run(undirected, 'left', 'right')
    firstPath.push('caller edit')
    assert.deepEqual(run(undirected, 'left', 'right'), ['left', 'middle', 'right'], 'each result is independent')

    const length = 2_000
    const chain = makeGraph(Array.from({ length }, (_, index) => [
      String(index), index + 1 < length ? [String(index + 1)] : [],
    ]))
    assert.deepEqual(run(chain, '0', String(length - 1)), Array.from({ length }, (_, index) => String(index)))
  },
}
