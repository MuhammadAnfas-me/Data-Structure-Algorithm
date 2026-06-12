function sum(num){
    if(num === 0) return 0
    return num + sum(num-1)
}

// console.log(sum(5))


function factorial(num){
    if(num === 0) return 1
    return num * factorial(num-1)
}

// console.log(factorial(5))

function print(num){
    if(num === 0) return 0
    console.log(num)
    return print(num-1)
}

// print(5)

function print1ToN(num,i = 1){
    if(i > num) return 0
    console.log(i)
    return print1ToN(num, i+1)
}
// print1ToN(5)

function sumOfArray(arr,i = 0){
    if(i === arr.length) return 0
    return arr[i] + sumOfArray(arr,i+1)
}

// console.log(sumOfArray([1,2,3,4,5]))

function countNumbers(num){
    if(num === 0 ) return 0
    return 1 + countNumbers(Math.floor(num/10))
}

// console.log(countNumbers(5651))

function reverseNumber(num, rev = 0){
    if(num === 0) return rev
    return reverseNumber(Math.floor(num / 10), rev * 10 + (num % 10))
}

// console.log(reverseNumber(1562))

function checkPalindrom(str, start = 0, end = str.length-1){
    if(start >= end) return true
    if(str[start] !== str[end]) return false
    return checkPalindrom(str, start +1 , end - 1)
}

// console.log(checkPalindrom("madam"))

function power(num, pow){
    if(pow === 0) return 1
    return num * power(num , pow-1)
}

// console.log(power(2, 3))

function fibnocci(num){
    if( num <= 1) return num
    return fibnocci(num - 1) + fibnocci(num - 2)
}

console.log(fibnocci(6))





let arr = [[12,22], {},"str", false, 0, 52 ,62,[2,5,"tr",[1,"str",{}]]]

function sumOfNumbers(arr){
    let sum = 0

    for(let item of arr){
        if(typeof item === "number"){
            sum += item
        }else if(Array.isArray(item)){
            sum += sumOfNumbers(item)
        }
    }
    return sum
}

// console.log(sumOfNumbers(arr))