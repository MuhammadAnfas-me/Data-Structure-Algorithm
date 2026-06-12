
function shiftString(str, n){
    let result = ""
    for(i=0; i<str.length; i++){
        let char = str[i]
        if(char >= "a" && char <= "z"){
            let newCharCode = ((char.charCodeAt(0) - 97 + n) % 26) + 97
            result += String.fromCharCode(newCharCode)
        }else if(char >= "A" && char <= "Z"){
            let newCharCode = ((char.charCodeAt(0) - 65 + n) % 26) + 65
            result += String.fromCharCode(newCharCode)
        }else{
            result += char
        }
    }
    return result
}

// console.log(shiftString("aaa",3))

// =======================================================================|
//                          Linear Search                                 |
// =======================================================================|

let arr = [1,2,3,4,5,6,47,52]

function LinearSearch(arr, val){
    for(i=0; i<arr.length; i++){
        if(val === arr[i]){
            return i
        }
    }
    return "Not found"
}

// With Recurtion-

function Linear(arr, start ,end ,val){
    if(start > end) return -1
    if(arr[start] === val){
        return start
    }else{
        return Linear(arr, start+1, end, val)
    }
    
}

// console.log(LinearSearch(arr,6))
// console.log(Linear(arr, 0, arr.length-1, 52))

// =======================================================================|
//                          Binary Search                                 |
// =======================================================================|

function BinarySearch(arr, val){
    let left = 0
    let right = arr.length - 1

    while(left <= right){
        let mid = Math.floor((left + right) / 2)

        if(arr[mid] === val){
            return mid
        }else if(arr[mid] < val){
            left = mid + 1 
        }else{
            right = mid -1
        }
    }
    return "Not found"
}

// console.log(BinarySearch(arr, 6))

// With Recurtion

function Binary(arr, left, right, val){
    if(left > right) return -1

    let mid = Math.floor((left + right) / 2)

    if(arr[mid] === val){
        return mid
    }else if(arr[mid] < val){
        return Binary(arr, mid+1, right, val)
    }else{
        return Binary(arr, left, mid-1, val)
    }
}

// console.log(Binary(arr, 0, arr.length-1, 1))

function sum(num){
    if(num===0)return 0
    let str = num.toString()
    let sum = 0
    for(let i=0; i<str.length; i++){
        sum+= Number(str[i])
    }
    return sum
}

// console.log(sum(123))




