class treeNode{
    constructor(val){
        this.value = val
        this.left = null
        this.right = null
    }
}

const root = new treeNode(90)

root.left = new treeNode(30)
root.right = new treeNode(60)

root.left.left = new treeNode(15)
root.left.right = new treeNode(40)

root.right.left = new treeNode(55)
root.right.right = new treeNode(70)



// Itreative method
function search(root, target){
    let current = root

    while(current !== null){
        if(current.value === target){
            return true
        }

        if(target < current.value){
            current = current.left
        }else{
            current = current.right
        }
    }

    return false
}

// console.log(search(root, 54))


// Recursive method

function Search(root, target){
    if(root === null){
        return false
    }

    if(root.value === target){
        return true
    }

    if(target < root.value){
        return Search(root.left, target)
    }
    return Search(root.right, target)
}

// console.log(Search(root, 59))

// Insertion

function insert(root, val){
    let newNode = new treeNode(val)
    let current = root

    while(true){
        if(current.value < val){
            if(current.right === null){
                current.right = newNode
                break;
            }
            current = current.right
        }else{
            if(current.left === null){
                current.left = newNode
                break;
            }
            current = current.left
        }
    }
    return root
}


// console.log(insert(root, 65))

// Recursive method 
function Insert(root, val){
    if(root === null){
        return new treeNode(val)
    }

    if(val < root.value){
        root.left = Insert(root.left, val)
    }else{
        root.right =  Insert(root.right, val)
    }
    return root
}

// console.log(Insert(root, 65))

// =======================================
//              Deletion
// =======================================

function deletenode(root, val){
    if(root === null){
        return null
    }

    if(val < root.value){
        root.left = deletenode(root.left, val)
    }else if(val > root.value){
        root.right = deletenode(root.right, val)
    }else{
        if(root.left === null && root.right === null){
            return null
        }

        if(root.left === null){
            return root.right
        }

        if(root.right === null){
            return root.left
        }

        let successor = findMin(root.right)
        root.value = successor.value

        root.right = deletenode(root.right, successor.value)
    }
    return root
}

function findMin(node){
    while(node.left !== null){
        node = node.left;
    }
    return node
}

// console.log(deletenode(root, 60))


// ================================================================
//                      Types of Trversal
// ================================================================

// Preorder traversal
function preorder(root){

    if(root === null){
        return;
    }

    console.log(root.value);

    preorder(root.left);

    preorder(root.right);
}

// Inorder traversal
function inorder(root){

    if(root === null){
        return;
    }

    inorder(root.left);

    console.log(root.value);

    inorder(root.right);
}

// Postorder travesal
function postorder(root){

    if(root === null){
        return;
    }

    postorder(root.left);

    postorder(root.right);

    console.log(root.value);
}

// Level order Traversal

function levelOrder(root){

    if(root === null){
        return;
    }

    const queue = [root];

    while(queue.length){

        const current = queue.shift();

        console.log(current.value);

        if(current.left){
            queue.push(current.left);
        }

        if(current.right){
            queue.push(current.right);
        }
    }
}

//////////////////////////////////////////////////////////////////////////
//                         Some basic problems
//////////////////////////////////////////////////////////////////////////


function countNode(root){
    if(root === null){
        return 0
    }

    return 1 + countNode(root.left) + countNode(root.right)
}

function findMax(root){
    if(root === null){
        return null
    }

    return Math.max(root.value ,findMax(root.left), findMax(root.right))
}


function findMin(root){
    if(root === null){
        return null
    }

    return Math.min(root.value, findMin(root.left), findMin(root.right))
}

function findHeight(root){
    if(root === null){
        return 0 
    }

    const leftRoot = findHeight(root.left)
    const rightRoot = findHeight(root.right)

    return 1 + Math.max(leftRoot, rightRoot)
}


function countInternal(root){
    if(root === null){
        return 0
    }

    if(root.left === null && root.right === null){
        return 0
    }

    return 1 + countInternal(root.left) + countInternal(root.right)
}


function countLeaf(root){
    if(root === null){
        return 0
    }

    if(root.left === null && root.right === null){
        return 1
    }

    return countLeaf(root.left) + countLeaf(root.right)
}


function searchNonBst(root, target){
    if(root == null){
        return false
    }

    if(root.value === target){
        return true
    }

    return searchNonBst(root, target) || searchNonBst(root, target)
}
// console.log(findMax(root))


function isValidBst(root, min = -Infinity, max = Infinity){
    if(root === null){
        return true
    }

    if(root.value <= min || root.value >= max){
        return false
    }

    return (
        isValidBst(root.left, min, root.value) &&
        isValidBst(root.right, root.value, max)
    )
}

function findKth(root,n){
    if(root === null){
        return null
    }

    let result = null
    let count = 0
    function dfs(node){
        if(!node || result !== null) return 

        dfs(node.right)
        count++

        if(count === n){
            result = node.value
            result
        }
        dfs(node.left)

    }

    dfs(root)
    return result
}

console.log(findKth(root, 1))
