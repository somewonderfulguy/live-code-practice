import assert from 'node:assert/strict'
import twoSum from './arrays/twoSum.check.mjs'
import groupAnagrams from './strings/groupAnagrams.check.mjs'
import mergeSort from './sorting/mergeSort.check.mjs'
import shortestPathBFS from './graphs/shortestPathBFS.check.mjs'

export default {
  'arrays/twoSum': twoSum,
  'strings/groupAnagrams': groupAnagrams,
  'sorting/mergeSort': mergeSort,
  'graphs/shortestPathBFS': shortestPathBFS,
  'arrays/runningTotals': { test(m) {
    const input = Object.freeze([Object.freeze({ date: 'b', value: 3 }), Object.freeze({ date: 'a', value: -5 }), Object.freeze({ date: 'a', value: 0 })])
    assert.deepEqual(m.runningTotals(input), [{ date: 'b', value: 3, total: 3 }, { date: 'a', value: -5, total: -2 }, { date: 'a', value: 0, total: -2 }])
    assert.notEqual(m.runningTotals(input)[0], input[0])
    assert.deepEqual(m.runningTotals([]), [])
    assert.deepEqual(m.prefixSums([1, -2, 0, 4]), [1, -1, -1, 3])
    assert.deepEqual(m.prefixSums([]), [])
  } },
  'arrays/removeDuplicatesFromSortedArray': { test(m) {
    for (const [values, expected] of [[[], []], [[2], [2]], [[-2,-2,0,1,1,1], [-2,0,1]], [[3,3,3], [3]], [[1,2,3], [1,2,3]]]) {
      const frozen = Object.freeze([...values])
      const result = m.removeDuplicatesFromSortedArray(frozen)
      assert.deepEqual(result, expected)
      assert.notEqual(result, frozen)
      const copy = [...values]
      const length = m.removeDuplicatesInPlace(copy)
      assert.equal(length, expected.length)
      assert.deepEqual(copy.slice(0, length), expected)
    }
  } },
  'arrays/mergeSortedArrays': { test(m) {
    for (const [a,b,expected] of [[[],[],[]],[[1],[],[1]],[[],[-1],[-1]],[[1,1,3],[1,2,2],[1,1,1,2,2,3]],[[-5,-1,9],[-3,0,8],[-5,-3,-1,0,8,9]]]) {
      const left = Object.freeze(a)
      const right = Object.freeze(b)
      const merged = m.mergeSortedArrays(left, right)
      assert.deepEqual(merged, expected)
      assert.notEqual(merged, left)
      assert.notEqual(merged, right)
    }
  } },
  'arrays/mergeIntervals': { test(m) {
    const input = Object.freeze([{start:5,end:7},{start:1,end:3},{start:2,end:4},{start:7,end:7}].map(Object.freeze))
    assert.deepEqual(m.mergeIntervals(input), [{start:1,end:4},{start:5,end:7}])
    assert.deepEqual(m.mergeIntervals([{start:1,end:10},{start:2,end:3},{start:10,end:12}]), [{start:1,end:12}])
    assert.deepEqual(m.mergeIntervals([]), [])
    const single = {start:1,end:1}
    assert.notEqual(m.mergeIntervals([single])[0], single)
    for (const bad of [{start:2,end:1},{start:NaN,end:2},{start:1,end:Infinity}]) assert.throws(()=>m.mergeIntervals([bad]), RangeError)
  } },
  'arrays/maxSubarraySumOfSizeK': { test(m) {
    assert.equal(m.maxSubarraySumOfSizeK(Object.freeze([2,1,5,1,3,2]),3),9)
    assert.equal(m.maxSubarraySumOfSizeK([-1,-2,-3],2),-3)
    assert.equal(m.maxSubarraySumOfSizeK([5,-8,4],1),5)
    assert.equal(m.maxSubarraySumOfSizeK([5,-8,4],3),1)
    for (const k of [-1,0,4,1.5,NaN,Infinity]) assert.equal(m.maxSubarraySumOfSizeK([1,2,3],k),null)
    assert.equal(m.maxSubarraySumOfSizeK([],1),null)
  } },
  'strings/isPalindrome': { test(m) {
    for (const fn of [m.isPalindromePointers,m.isPalindromeReverse]) {
      for (const [value, expected] of [['Level!',true],['Was it a car or a cat I saw?',true],['0P',false],['',true],['!? ',true],['banana',false],['abca',false],['A1 a',true]]) assert.equal(fn(value),expected,value)
    }
  } },
  'strings/validParentheses': { test(m) {
    for (const [value,expected] of [['',true],['()[]{}',true],['{[()]}',true],['([)]',false],['(]',false],['((())',false],[']',false],['(()))(',false],['(a)',false],[' ',false]]) assert.equal(m.validParentheses(value),expected,value)
  } },
  'strings/longestSubstringWithoutRepeatingChars': { test(m) {
    for (const [value,expected] of [['',0],['abcabcbb',3],['bbbbb',1],['pwwkew',3],['dvdf',3],['abba',2],['abcdef',6],['😀a😀b',3],['a a',2]]) assert.equal(m.longestSubstringWithoutRepeatingChars(value),expected,value)
  } },
  'searching/linearSearch': { test(m) {
    assert.equal(m.linearSearch([],1),false)
    assert.equal(m.linearSearch(Object.freeze([1,3,5]),3),true)
    assert.equal(m.linearSearch([1,3,5],9),false)
    assert.equal(m.linearSearch([0,-0],0),true)
    assert.equal(m.linearSearch([NaN],NaN),false)
    const item={id:1}
    assert.equal(m.linearSearch([item],item),true)
    assert.equal(m.linearSearch([item],{id:1}),false)
  } },
  'searching/binarySearch': { test(m) {
    for (const fn of [m.binarySearchSimple,(a,b)=>m.binarySearch(a,b,(x,y)=>x-y)]) {
      for (const values of [[],[4],[-4,-1,0,0,2,9]]) {
        for (const target of [-5,-4,-1,0,2,4,9,10]) {
          const index=fn(Object.freeze([...values]),target)
          if (values.includes(target)) { assert.ok(index>=0 && index<values.length); assert.equal(values[index],target) }
          else assert.equal(index,-1)
        }
      }
    }
    const people=Object.freeze([{id:1},{id:3},{id:8}])
    assert.equal(m.binarySearch(people,{id:3},(a,b)=>a.id-b.id),1)
    assert.equal(m.binarySearch([9,6,3],6,(a,b)=>b-a),1)
  } },
  'searching/twoCrystalBalls': { test(m) {
    for(let size=0;size<=35;size++) {
      for(let transition=0;transition<=size;transition++) {
        const values=Object.freeze(Array.from({length:size},(_,i)=>i>=transition))
        assert.equal(m.twoCrystalBalls(values),transition===size?-1:transition)
      }
    }
    let reads=0
    const data=new Proxy(Array.from({length:10000},(_,i)=>i>=9900),{get(target,key,receiver){
      if(typeof key==='string' && /^(0|[1-9][0-9]*)$/.test(key)) reads++
      return Reflect.get(target,key,receiver)
    }})
    assert.equal(m.twoCrystalBalls(data),9900)
    assert.ok(reads<=250,'Use square-root jumps rather than a full linear scan')
  } },
  'sorting/bubbleSort': { test(m) {
    for(const values of [[],[1],[4,2,7,3],[1,2,3],[-1,3,0,-1],[5,4,3,2,1]]) {
      const input=[...values]
      assert.equal(m.bubbleSort(input),input)
      assert.deepEqual(input,[...values].sort((a,b)=>a-b))
    }
  } },
  'recursion/factorial': { test(m) {
    for(const [n,value] of [[0,1],[1,1],[2,2],[5,120],[10,3628800],[18,6402373705728000]]) assert.equal(m.factorial(n),value)
    for(const n of [-1,0.5,19,NaN,Infinity]) assert.throws(()=>m.factorial(n),RangeError)
  } },
  'recursion/fibonacci': { test(m) {
    for(const [n,value] of [[0,0],[1,1],[2,1],[3,2],[10,55],[40,102334155],[78,8944394323791464]]) assert.equal(m.fibonacci(n),value)
    for(const n of [-1,0.5,79,NaN,Infinity]) assert.throws(()=>m.fibonacci(n),RangeError)
  } },
  'trees/findNodeById': { test(m) {
    const leaf=Object.freeze({id:'target',name:'first',type:'file'})
    const nested=Object.freeze({id:'folder',name:'src',type:'folder',children:Object.freeze([leaf])})
    const forest=Object.freeze([Object.freeze({id:'root',name:'root',type:'folder',children:Object.freeze([nested])}),Object.freeze({id:'target',name:'second',type:'file'})])
    assert.equal(m.findNodeById(forest,'target'),leaf)
    assert.deepEqual(m.findPathByIdBonus(forest,'target'),['root','src','first'])
    assert.deepEqual(m.findPathByIdBonus(forest,'root'),['root'])
    assert.equal(m.findNodeById(forest,'missing'),null)
    assert.equal(m.findPathByIdBonus(forest,'missing'),null)
    assert.equal(m.findNodeById([],'target'),null)
    assert.equal(m.findPathByIdBonus([],'target'),null)
  } },
  'trees/buildCommentTree': { test(m) {
    const input=Object.freeze([{id:3,parentId:1,text:'early child'},{id:1,parentId:null,text:'root'},{id:2,parentId:1,text:'later child'},{id:4,parentId:3,text:'grandchild'},{id:5,parentId:null,text:'other'}].map(Object.freeze))
    const output=m.buildCommentTree(input)
    assert.deepEqual(output,[{id:1,parentId:null,text:'root',children:[{id:3,parentId:1,text:'early child',children:[{id:4,parentId:3,text:'grandchild',children:[]}]},{id:2,parentId:1,text:'later child',children:[]}]},{id:5,parentId:null,text:'other',children:[]}])
    assert.notEqual(output[0],input[1])
    assert.deepEqual(m.buildCommentTree([]),[])
    for(const invalid of [[{id:1,parentId:2,text:'orphan'}],[{id:1,parentId:null,text:'a'},{id:1,parentId:null,text:'b'}],[{id:1,parentId:1,text:'self'}],[{id:1,parentId:2,text:'a'},{id:2,parentId:1,text:'b'}]]) assert.throws(()=>m.buildCommentTree(invalid),Error)
  } },
  'trees/flattenCategories': { test(m) {
    const input=Object.freeze([Object.freeze({id:'frontend',name:'Frontend',children:Object.freeze([Object.freeze({id:'react',name:'React',children:Object.freeze([Object.freeze({id:'nextjs',name:'Next.js'})])}),Object.freeze({id:'vue',name:'Vue'})])}),Object.freeze({id:'backend',name:'Backend',children:Object.freeze([Object.freeze({id:'node',name:'Node.js'})])})])
    const output=m.flattenCategories(input)
    assert.deepEqual(output,[
      {id:'frontend',name:'Frontend',parentId:null,depth:0,path:['Frontend']},
      {id:'react',name:'React',parentId:'frontend',depth:1,path:['Frontend','React']},
      {id:'nextjs',name:'Next.js',parentId:'react',depth:2,path:['Frontend','React','Next.js']},
      {id:'vue',name:'Vue',parentId:'frontend',depth:1,path:['Frontend','Vue']},
      {id:'backend',name:'Backend',parentId:null,depth:0,path:['Backend']},
      {id:'node',name:'Node.js',parentId:'backend',depth:1,path:['Backend','Node.js']},
    ])
    assert.notEqual(output[0].path,output[1].path)
    output[0].path.push('changed')
    assert.deepEqual(output[1].path,['Frontend','React'])
    assert.deepEqual(m.flattenCategories([]),[])
  } },
}
