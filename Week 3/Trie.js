// class treeNode{
//     constructor(val){
//         this.value = val
//         this.children = []
//     }
// }

// const root = new treeNode("A")

// const b = new treeNode("B")
// const c = new treeNode("C")
// const d = new treeNode("D")
// root.children.push(b,c,d)

// b.children.push(new treeNode("E"))
// c.children.push(new treeNode("F"))

// console.log(c.children)

class TrieNode {
  constructor () {
    this.childrens = {}
    this.isEnd = false
  }
}

class Trie {
  constructor () {
    this.root = new TrieNode()
  }

  insert (word) {
    let current = this.root

    for (let char of word) {
      if (!current.childrens[char]) {
        current.childrens[char] = new TrieNode()
      }
      current = current.childrens[char]
    }

    current.isEnd = true
  }

  search (word) {
    let current = this.root

    for (let char of word) {
      if (!current.childrens[char]) {
        return false
      }

      current = current.childrens[char]
    }
    return current.isEnd
  }

  printWords (node = this.root, word = '') {
    if (node.isEnd) {
      console.log(word)
    }

    for (let char in node.childrens) {
      this.printWords(node.childrens[char], word + char)
    }
  }

  delet(word) {
    this._delete(this.root, word, 0)
  }

    _delete(node, word, index){
        if(!node) return false 

        if(index === word.length){
            if(!node.isEnd) return false

            node.isEnd = false

            return Object.keys(node.childrens).length === 0
        }

        let char  = word[index]
        let child = node.childrens[char]

        if(!child) return

        let shouldDeleteChild = this._delete(child, word, index+1)

        if(shouldDeleteChild){
            delete node.childrens[char]
        }

        return Object.keys(node.childrens).length === 0 && !node.isEnd
    }

  autoComplete(prefix){
    let current = this.root

    for(const char of prefix){
      if(!current.childrens[char]){
        return []
      }

      current = current.childrens[char]
    }
    const result = []
    this._collectWords(current, prefix, result) 
    return result
  }
}

const trie = new Trie()

trie.insert('cat')
trie.insert('car')
trie.insert('dog')

trie.delet('car')
trie.printWords()
// console.log(trie.autoComplete("ca"))
