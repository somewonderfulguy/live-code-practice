// Each parent is <= its children. The root is the current minimum.
export class MinHeap {
  private readonly values: number[] = []

  get size(): number {
    return this.values.length
  }

  push(value: number): void {
    this.values.push(value)
    let index = this.values.length - 1
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2)
      if (this.values[parent]! <= this.values[index]!) break
      this.swap(index, parent)
      index = parent
    }
  }

  peek(): number | undefined {
    return this.values[0]
  }

  pop(): number | undefined {
    const minimum = this.values[0]
    if (minimum === undefined) return undefined
    const last = this.values.pop()!
    if (this.values.length === 0) return minimum
    this.values[0] = last

    let index = 0
    while (true) {
      const left = index * 2 + 1
      if (left >= this.values.length) break
      const right = left + 1
      const smaller = right < this.values.length && this.values[right]! < this.values[left]!
        ? right
        : left
      if (this.values[index]! <= this.values[smaller]!) break
      this.swap(index, smaller)
      index = smaller
    }

    return minimum
  }

  private swap(left: number, right: number): void {
    const value = this.values[left]!
    this.values[left] = this.values[right]!
    this.values[right] = value
  }
}
