class Maxheap {
  constructor () {
    this.heap = []
  }

  insert (val) {
    this.heap.push(val)
    // this.heapifyUp()
  }

  heapSort(arr){
    this.heap = [...arr]

    this.buildUp()
    for(let end = this.heap.length-1; end>0; end--){
      this.swap(0, end)

      this.heapifyDownFrom(0, end)
    }
    return this.heap
  }

  buildUp(){
    let start = Math.floor((this.heap.length /2) - 1)

    for(let i = start; i>=0; i--){
      this.heapifyDownFrom(i, this.heap.length)
    }
  }

  remove () {
    if (this.heap.length === 0) {
      return null
    }
    if (this.heap.length === 1) {
      return this.heap.pop()
    }

    let max = this.heap[0]
    this.heap[0] = this.heap.pop()
    this.heapifyDown()
  }

  heapifyDownFrom(index, size){
    while(true){
        let left = this.getLeftChildIndex(index)
        let right = this.getRightChildIndex(index)

        let largest = index

        if(left < size && this.heap[left] > this.heap[largest]){
            largest = left
        }

        if(right < size && this.heap[right] > this.heap[largest]){
            largest =  right
        }

        if(largest === index){
            break
        }
        this.swap(largest, index)
        index = largest
    }
  }

  heapifyDown () {
    let index = 0

    while (true) {
      let left = this.getLeftChildIndex(index)
      let right = this.getRightChildIndex(index)

      let largest = index

      if (left < this.heap.length && this.heap[left] > this.heap[largest]) {
        largest = left
      }

      if (right < this.heap.length && this.heap[right] > this.heap[largest]) {
        largest = right
      }

      if (largest === index) break

      this.swap(largest, index)
      index = largest
    }
  }

  heapifyUp () {
    let index = this.heap.length - 1

    while (index > 0) {
      let parent = this.getParentIndex(index)

      if (this.heap[parent] >= this.heap[index]) {
        break
      }

      this.swap(parent, index)
      index = parent
    }
  }

  swap (i, j) {
    ;[this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]]
  }

  getParentIndex (i) {
    return Math.floor((i - 1) / 2)
  }

  getLeftChildIndex (i) {
    return i * 2 + 1
  }

  getRightChildIndex (i) {
    return i * 2 + 2
  }

  display () {
    console.log(this.heap)
  }
}
let h = new Maxheap()

// h.insert(90)
// h.insert(80)
// h.insert(70)
// h.insert(60)
// h.insert(50)
// h.insert(40)
// h.insert(30)
// h.insert(20)
// h.insert(100)

console.log(h.heapSort([90,10,80,20,50,40,60,30]))

// h.display()
// h.buildUp()



// h.remove()
// h.remove()
// h.remove()

// h.display()



///////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////


class MinHeap{
    constructor(){
        this.minHeap = []
    }

    insert(val){
        this.minHeap.push(val)
        this.heapifyUpmin()
    }

    getLeftChild(i){
        return i * 2 + 1
    }

    getRightChild(i){
        return i * 2 + 2
    }

    getParent(i){
        return Math.floor((i -1)/2)
    }

    swapmin(i, j){
        [this.minHeap[i], this.minHeap[j]] = [this.minHeap[j], this.minHeap[i]]
    }

    heapifyUpmin(){
        let index = this.minHeap.length - 1 

        while(index > 0){
            let parent = this.getParent(index)
    
            if(this.minHeap[parent] <= this.minHeap[index] ){
                break
            }
            this.swapmin(parent, index)

            index = parent
        }
    }

    heapifyDownmin(){
        let index = 0

        while(true){
            
            let left = this.getLeftChild(index)
            let right = this.getRightChild(index)

            let smallest = index

            if(left < this.minHeap.length && this.minHeap[left] <= this.minHeap[smallest]){
                smallest = left
            }

            if(right < this.minHeap.length && this.minHeap[right] <= this.minHeap[smallest]){
                smallest = right
            }

            if(smallest === index) break
            this.swapmin(smallest, index)
            index = smallest
        }
    }

    removemin(){
        if(this.minHeap.length === 0){
            return null
        }

        if(this.minHeap.length === 1){
            return this.minHeap.pop()
        }

        let small = this.minHeap[0]
        this.minHeap[0] = this.minHeap.pop()
        this.heapifyDownmin()
        return small
    }

    display(){
        console.log(this.minHeap)
    }
}

let h2 = new MinHeap()

h2.insert(90)
h2.insert(80)
h2.insert(40)
h2.insert(50)
h2.insert(20)

h2.removemin()
// h2.display()