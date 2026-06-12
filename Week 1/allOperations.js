class Node{
    constructor(val){
        this.value = val;
        this.next = null
    }
}

class linkedList{
    constructor(){
        this.head = null
    }

    insert(arr){
        if(this.head === null){
            this.head = new Node(arr[0])
        }

        let current = this.head
        for(let i=1; i<arr.length; i++){
            let newNode = new Node(arr[i])
            current.next = newNode
            current = current.next
        }
    }

    insertByStart(val){
        let newNode = new Node(val)
        if(this.head == null){
            this.head = newNode
            return
        } 

        newNode.next = this.head
        this.head = newNode
    }

    insertAtEnd(val){
        let newNode = new Node(val)
        let current = this.head

        while(current.next !== null){
            current = current.next
        }
        current.next = newNode
    }

    deleteByValue(val){

        if(this.head.value === val){
            this.head = this.head.next
            return
        }

        let current =this.head
        while(current.next !== null){
            if(current.next.value === val){
                current.next = current.next.next
                return
            }
            current = current.next
        }
    }

    insertBefore(pos, val){
        let newNode = new Node(val)

        if(this.head.value === pos){
            newNode.next = this.head
            this.head = newNode
            return
        }

        let current = this.head
        while(current.next !== null){
            if(current.next.value === pos){
                newNode.next = current.next
                current.next = newNode
                return 
            }
            current = current.next
        }
    }

    insertAfter(pos, val){
        let newNode = new Node(val)

        if(this.head.value === pos){
            newNode.next = this.head.next
            this.head.next = newNode
            return
        }

        let current = this.head
        while(current.next !== null){
            if(current.next.value === pos){
                newNode.next = current.next.next
                current.next.next = newNode
                return
            }
            current = current.next
        }
    }

    reverse(){
        let current = this.head
        let prev = null

        while(current.next !== null){
            let next = current.next
            current.next = prev
            prev = current
            current = next
        }
        this.head = prev
    }

    removeDup(){
        let current = this.head

        while(current.next !== null){
            if(current.value === current.next.value){
                current.next = current.next.next
            }else{
                current = current.next
            }
        }
    }

    print(){
        let current = this.head
        while(current !== null){
            console.log(current.value)
            current = current.next
        }
    }
}
let arr = [10,10,10,20,30,40,50,60,60]
let list = new linkedList()
list.insert(arr)

// =====================================================================================|
//                                  CRUD OPERATIONS                                      |
// =====================================================================================|
list.insertByStart(1)
list.insertAtEnd(100)
list.insertBefore(20, 300)
list.insertAfter(20, 600)

list.deleteByValue(10)
list.reverse()
list.removeDup()


list.print()