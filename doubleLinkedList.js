class Node{
    constructor(val){
        this.value = val
        this.next = null
        this.prev = null
    }
}

class doublelinkedList{
    constructor(){
        this.head = null
    }

    insert(val){
        let newNode = new Node(val)

        if(this.head === null){
            this.head = newNode
            return 
        }

        let current = this.head

        while(current.next !== null){
            current = current.next
        }

        current.next = newNode
        newNode.prev = current
    }

    print(){
        let current = this.head
        while(current !== null){
            console.log(current.value)
            current = current.next
        }
    }
}

let list = new doublelinkedList()
list.insert(10)
list.insert(20)
list.insert(30)
list.insert(40)
list.insert(50)

list.print()

