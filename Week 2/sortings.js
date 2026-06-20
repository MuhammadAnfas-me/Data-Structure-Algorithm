// =======================================================================|
//                            Bubble Sort                                 |
// =======================================================================|

let arr = [5, 3, 1, 8, 2, 4, 6]

function bubbleSort(arr){
    for(let i = 0; i<arr.length-1; i++){
        let swapped = true
        for(let j = 0; j < arr.length-1-i; j++){

            if(arr[j] > arr[j+1]){
                let temp = arr[j]
                arr[j] = arr[j+1]
                arr[j+1] = temp
                swapped = false
            }

        }
        if(swapped) break;
    }
    return arr
}

// console.log(bubbleSort(arr))

// =======================================================================|
//                          Selection Sort                                |
// =======================================================================|

function selectionSort(arr){
    for(let i=0; i<arr.length; i++){
        let minIndex = i
        let changed = false
        for(let j=i+1; j< arr.length; j++){
            if(arr[j] < arr[minIndex]){
                minIndex = j
                changed = true
            }
        }
        if(changed){
        let temp = arr[i]
        arr[i] = arr[minIndex]
        arr[minIndex] = temp
        }
    }
    return arr
}

// console.log(selectionSort(arr))


// =======================================================================|
//                          Insertion Sort                                |
// =======================================================================|

function InsertionSort(){
    for(let i=0; i<arr.length; i++){
        let current = arr[i]
        let j = i - 1 

        while(j >= 0 && arr[j] > current){
            arr[j+1] = arr[j]
            j--
        }
        arr[j+1] = current
    }

    return arr
}

// console.log(InsertionSort(arr))


// =======================================================================|
//                          Merge Sort                                    |
// =======================================================================|

function mergeSort(arr){
    if(arr.length <= 1) return arr

    let mid = Math.floor(arr.length / 2)

    let left = mergeSort(arr.slice(0,mid))
    let right = mergeSort(arr.slice(mid))

    return merge(left , right)
}

function merge(left, right){
    let result = []
    let i=0, j=0;

    while(i < left.length && j < right.length){
        if(left[i] < right[j]){
            result.push(left[i])
            i++
        }else{
            result.push(right[j])
            j++
        }
    }
    return result.concat(left.slice(i)).concat(right.slice(j))
}

// console.log(mergeSort(arr))


// =======================================================================|
//                          Quick Sort                                    |
// =======================================================================|

// let arr = [2, 3, 1, 8, 5]


function quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
            
        let pivotIndex = partition(arr, low, high);
        quickSort(arr, low, pivotIndex - 1);
        quickSort(arr, pivotIndex + 1, high);
    }
    return arr;
}
function partition(arr, low, high) {
    let pivot = arr[high]; 
    let i = low - 1; 
             
    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}




function bubble(arr,low = 0, high = arr.length-1){
    if(low < high){
        let pivotI = bub(arr,low,high)

        bubble(arr, low , pivotI-1)
        bubble(arr,pivotI + 1, high)
    }
    return arr
}

function bub(arr, low, high){
    let piv = arr[high]
    let i = low - 1
    
    for(let j = low; j<high; j++){
        if(arr[j] < piv){
            i++
            [arr[i], arr[j]] = [arr[j], arr[i]]
        }
    }

    [arr[i+1], arr[high]] = [arr[high], arr[i+1]]
    return i+1
}


console.log(bubble(arr))


