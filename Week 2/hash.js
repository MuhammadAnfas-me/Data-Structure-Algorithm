class Hash{
    constructor(size = 10){
        this.table = new Array(size)
    }

    hash(key){
        let total = 0
        for(let char of key){
            total += char.charCodeAt(0)
        }
        return total % this.table.length
    }

    set(key, value){
        let index = this.hash(key)
        if(!this.table[index]){
            this.table[index] = []
        }
        this.table[index].push([key, value])
    }

    get(key){
        let index = this.hash(key)
        let bucket =  this.table[index];
        if(!bucket) return undefined

        for(let [k, v] of bucket){
            if(k === key) return v
        }
        return undefined
    }

    display(){
        console.log(this.table)
    }
}

let h = new Hash()

h.set("a",10)
h.set("s",20)
h.set("d",30)
h.set("f",40)
h.set("g",50)
h.set("h",60)

console.log(h.get(""))

h.display()




// Load Factor

class hashTable{
    constructor(size = 10){
        this.table = new Array(size)
        this.count = 0
    }
    
    hash(key){
        let total = 0
        for(let char of key){
            total += char.charCodeAt()
        }
        return total % this.table.length
    }
    
    set(key,val){
        let index = this.hash(key)
        let bucket = this.table[index]
        if(!bucket){
            this.table[index] = [[key, val]]
            this.count++
        }else{
            let found = false
            
            for(let pair of bucket){
                if(pair[0] === key){
                    pair[1] = val
                    found = true
                }
            }
            if(!found){
                bucket.push([key, val])
                this.count++
            }   
        }
            if(this.getLoadFactor()  > 0.75){
                  this.resize()
            }
    }
    
    resize(){
        console.log("Resizing...")
        let newTable = new Array(this.table.length * 2)
        let oldTable = this.table
        
        this.table = newTable
        this.count = 0
        
        for(let bucket of oldTable){
            if(bucket){
                for(let [k,v] of bucket){
                    this.set(k,v)
                }
            }
        }
    }
    
    getLoadFactor(){
            return this.count / this.table.length
    }
    
    get(key){
        let index = this.hash(key)
        
        let bucket = this.table[index]
        if(!bucket) return undefined
        
        for(let [k,v] of bucket){
            if(key === k) return v
        }
        return undefined
    }
}

let tb = new hashTable()

tb.set("a",15)
tb.set("b",25)
tb.set("b",35)
tb.set("d",45)
tb.set("e",55)
tb.set("r",55)
tb.set("q",55)
tb.set("g",55)
tb.set("f",55)
tb.set("e",55)


console.log(tb.getLoadFactor())
console.log(tb.table.length)




// linear Probhing

class hash{
    constructor(size = 10){
        this.table = new Array(size)
    }
    
    hash(key){
        let total = 0
        for(let char of key){
            total += char.charCodeAt(0)
        }
        return total % this.table.length
    }
    
    set(key,value){
        let index = this.hash(key)
        let i = 0
        
        while(this.table[index] !== undefined){
            index = (this.hash(key) + i) % this.table.length
            i++
        }
        this.table[index] = [key, value]
    }
    
    get(key){
        let index = this.hash(key)
        let i = 0
        while(this.table[index] !== undefined){
            if(this.table[index][0] === key){
                return this.table[index][1]
            }
            index = (this.hash(key) + i) % this.table.length 
            i++
        }
        return undefined
    }
}



let ht = new hash()
ht.set("a",10)
ht.set("b",20)
ht.set("c",30)

console.log(ht.get("b"))



// Double hashing

class hash{
    constructor(size = 10){
        this.table = new Array(size)
    }
    
    hash(key){
        let total = 0
        for(let char of key){
            total += char.charCodeAt(0)
        }
        return total % this.table.length
    }
    
    hash2(key){
        let total = 0
        for(let char of key){
            total += char.charCodeAt(0)
        }
        return 7 - (total % 7)
    }
    
    set(key,value){
        let index = this.hash(key)
        let step = this.hash2(key)
        let i = 0
        
        while(this.table[index] !== undefined){
            index = (this.hash(key) + i*step) % this.table.length
            i++
        }
        this.table[index] = [key, value]
    }
    
    get(key){
        let index = this.hash(key)
        let i = 0
        while(this.table[index] !== undefined){
            if(this.table[index][0] === key){
                return this.table[index][1]
            }
            index = (this.hash(key) + i*step) % this.table.length 
            i++
        }
        return undefined
    }
    
    display(){
        console.log(this.table)
    }
}



let ht = new hash()
ht.set("a",10)
ht.set("b",20)
ht.set("c",30)

console.log(ht.get("b"))