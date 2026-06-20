class stack {
  constructor () {
    this.items = []
  }

  push (elem) {
    this.items.push(elem)
  }

  pop () {
    if (this.isEmpty()) return null
    return this.items.pop()
  }

  display () {
    console.log(this.items)
  }

  peek () {
    if (this.isEmpty()) return null
    return this.items[this.items.length - 1]
  }

  isEmpty () {
    return this.items.length === 0
  }
}

// let sta = new stack()
// sta.push(10)
// sta.push(20)
// sta.push(30)
// sta.push(40)
// sta.push(50)
// sta.push(60)

// sta.pop()

// sta.display()
// console.log(sta.isEmpty())

// function isValid(str) {
//     let stack = [];
//     let map = {
//         ')': '(',
//         '}': '{',
//         ']': '['
//     };

//     for (let ch of str) {
//         if (ch === '(' || ch === '{' || ch === '[') {
//             stack.push(ch);
//         } else {
//             if (stack.pop() !== map[ch]) {
//                 return false;
//             }
//         }
//     }

//     return stack.length === 0;
// }

// console.log(isValid("{[[()]]}"))

class QueueUsingStack {
  constructor () {
    this.stack1 = []
    this.stack2 = []
  }

  enqueue (val) {
    this.stack1.push(val)
  }

  dequeue () {
    if (this.stack2.length === 0) {
      while (this.stack1.length > 0) {
        this.stack2.push(this.stack1.pop())
      }
    }

    return this.stack2.pop()
  }

  peek () {
    return this.stack2[this.length - 1]
  }

  isEmpty () {
    return this.stack2.length === 0
  }
  display () {
    console.log(this.stack1)
    console.log(this.stack2)
  }
}

let qs = new QueueUsingStack()

qs.enqueue(10)
qs.enqueue(20)
qs.enqueue(40)
qs.enqueue(50)
qs.enqueue(60)

console.log(qs.dequeue())
qs.display()
