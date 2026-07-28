class Graph{
    constructor(){
        this.adjacencyList = {}
    }

    addVertex(vertex){
        if(!this.adjacencyList[vertex]){
            this.adjacencyList[vertex] = []
        }
    }

    addEdges(vertex1, vertex2){
        this.adjacencyList[vertex1].push(vertex2)
        this.adjacencyList[vertex2].push(vertex1)
    }

    removeEdge(vertex1, vertex2){
        if(!this.adjacencyList[vertex1] && !this.adjacencyList[vertex2]){
            return null
        }

        this.adjacencyList[vertex1] = this.adjacencyList[vertex1].filter(vert => vert !== vertex2)
        this.adjacencyList[vertex2] = this.adjacencyList[vertex2].filter(vert => vert !== vertex1)
    }

    removeVertex(vertex){
        if(!this.adjacencyList[vertex]){
            return 
        }

        while(this.adjacencyList[vertex].length){
            let removedAdjacency = this.adjacencyList[vertex].pop()

            this.removeEdge(vertex, removedAdjacency)
        }
        delete this.adjacencyList[vertex]
    }

    DFS(start){
        let visted = new Set()
        let result = []

        const traverse = (vertex) => {
            if(!vertex){
                return 
            }

            visted.add(vertex)
            result.push(vertex)

            for(let neighbor of this.adjacencyList[vertex]){
                if(!visted.has(neighbor)){
                    traverse(neighbor)
                }
            }
        }
        traverse(start)
        return result
    }

    dfsItreative(start){
        let visited = new Set()
        let result = []
        let stack = [start]

        visited.add(start)
        while(stack.length){
            let current = stack.pop()
            result.push(current)

            for(let neighbor of this.adjacencyList[current]){
                if(!visited.has(neighbor)){
                    visited.add(neighbor)
                    result.push(neighbor)
                }
            }

        }
        return result
    }

    BFS(start){
        let queue = [start]
        let visited = new Set()
        let result = []

        visited.add(start)

        while(queue.length){
            const current = queue.shift()

            result.push(current)
            for(let neighbor of this.adjacencyList[current]){
                if(!visited.has(neighbor)){
                    visited.add(neighbor)
                    queue.push(neighbor)
                }
            }
        }
        return result
    }

    hasPath(start,dest){
        let visited = new Set([start])
        let queue = [start]
        
        while(queue.length){
            const current = queue.shift()
            if(current == dest){
                return true
            }
            for(let neighbor of this.adjacencyList[current]){
                if(!visited.has(neighbor)){
                    visited.add(neighbor)
                    queue.push(neighbor)
                }
            }
        }
        return false
    }
}

let g = new Graph()

g.addVertex("A")
g.addVertex("B")
g.addVertex("C")
g.addVertex("D")
g.addVertex("E")
g.addVertex("F")

g.addEdges("A", "C")
g.addEdges("A", "B")

g.addEdges("B","E")
g.addEdges("B","D")

g.addEdges("C","F")

console.log(g.hasPath("A","F"))


function isCyclic(graph){
    let visited = new Set()

    const dfs = (vertex, parent)=>{
        visited.add(vertex)

        for(const neighbor of graph[vertex]){
            if(!visited.has(neighbor)){
                if(dfs(neighbor, parent)){
                    return true
                }
            }else if(neighbor !== parent){
                return true
            }
        }
        return false
    }

    for(let vertex in graph){
        if(!visited.has(vertex)){
            if(dfs(vertex, null)){
                return true
            }
        }
    }

    return false
}