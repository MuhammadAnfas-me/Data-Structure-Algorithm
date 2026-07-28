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

  delet (word) {
    this._delete(this.root, word, 0)
  }

  _delete (node, word, index) {
    // Base case
    if (index === word.length) {
      node.isEnd = false
      return
    }

    const char = word[index]

    if (!node.childrens[char]) {
      return // Word doesn't exist
    }

    this._delete(node.childrens[char], word, index + 1)
  }

  _collectWords(node, prefix, result){
    if(node.isEnd){
      result.push(prefix)
    }
    for(const char in node.childrens){
      this._collectWords(node.childrens[char], prefix + char, result)
    }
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

// trie.delet('car')

console.log(trie.autoComplete("ca"))
