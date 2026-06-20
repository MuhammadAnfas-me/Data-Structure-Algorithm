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
