class Queue{
    constructor(){
        this.items = []
    }

    enqueue(val){
        this.items.push(val)
    }

    dequeue(){
        return this.items.shift()
    }
    peek(){
        return this.items[0]
    }

    isEmpty(){
        return this.items.length === 0
    }

    display(){
        return this.items
    }
}

let q = new Queue()

// q.enqueue(10)
// q.enqueue(20)
// q.enqueue(30)
// q.enqueue(40)
// q.enqueue(50)

// console.log(q.isEmpty())

class StackUsingQueue{
    constructor(){
        this.q1 = []
        this.q2 = []
    }

    push(val){
        this.q2.push(val)

        while(this.q1.length !== 0){
            this.q2.push(this.q1.shift())
        }

        [this.q1, this.q2] = [this.q2, this.q1]
    }

    pop(){
        return this.q1.shift()
    }

    peek(){
        return this.q1[0]
    }

    display(){
        console.log(this.q1)
    }

    isEmpty(){
        return this.q1.length === 0
    }
}

let qs = new StackUsingQueue()

qs.push(10)
qs.push(20)
qs.push(30)
qs.push(40)
qs.push(50)

console.log(qs.pop()) 
qs.display()


