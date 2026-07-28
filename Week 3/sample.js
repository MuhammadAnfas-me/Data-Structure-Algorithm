class node {
  constructor (val) {
    this.val = val
    this.left = null
    this.right = null
  }
}

class tree {
  constructor () {
    this.root = null
  }

  insert (val) {
    if (this.root === null) {
      this.root = new node(val)
      return
    }

    let queue = [this.root]

    while (queue.length) {
      let current = queue.shift()

      if (!current.left) {
        current.left = new node(val)
        return
      } else {
        queue.push(current.left)
      }

      if (!current.right) {
        current.right = new node(val)
        return
      } else {
        queue.push(current.right)
      }
    }
  }

  delete (val) {
    if (this.root === null) {
      return null
    }

    if (this.root.val && !this.root.left && !this.root.right) {
      this.root = null
      return
    }

    let queue = [this.root]
    let deapest = null
    let target = null

    while (queue.length) {
      deapest = queue.shift()

      if (deapest.val == val) {
        target = deapest
      }

      if (deapest.left) queue.push(deapest.left)
      if (deapest.right) queue.push(deapest.right)
    }
    if(!target) return
    target.val = deapest.val

    this.deleteDeapest(deapest)
  }

  deleteDeapest (deapest) {
    let queue = [this.root]

    while (queue.length) {
      let current = queue.shift()

      if (current.left) {
        if (current.left === deapest) {
          current.left = null
          return
        }
        queue.push(current.left)
      }

      if (current.right) {
        if (current.right === deapest) {
          current.right = null
          return
        }
        queue.push(current.right)
      }
    }
  }

  preOrder (root = this.root) {
    if (root === null) {
      return null
    }

    console.log(root.val)
    this.preOrder(root.left)
    this.preOrder(root.right)
  }

  deleteDuplicates(root = this.root){
    let map = new Map()

    function dfs(node){
        if(!node) return 

        map.set(node.val, (map.get(node.val) || 0)+1)
        dfs(node.left)
        dfs(node.right)
    }

    dfs(root)

    for(let [val, count] of map){
        while(count > 1){
            this.delete(val)
            count--
        }
    }
  }
}

let t = new tree()
t.insert(50)
t.insert(60)
t.insert(80)
t.insert(90)
t.insert(50)
t.insert(50)

t.deleteDuplicates()
t.preOrder()
