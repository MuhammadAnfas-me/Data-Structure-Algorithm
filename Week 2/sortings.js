// =======================================================================|
//                            Bubble Sort                                 |
// =======================================================================|

let arr = [5, 3, 8, 4, 1]

function bubbleSort(arr){
    for(let i = 0; i<arr.length-1; i++){
        let swapped = false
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
    }3

    return arr
}

// console.log(InsertionSort(arr))


// =======================================================================|
//                          Merge Sort                                    |
// =======================================================================|

function mergeSort(arr){
    if(arr.length <= 1 ) return arr

    let mid = Math.floor(arr.length / 2)

    let left = mergeSort(arr.slice(0,mid));
    let rigth = mergeSort(arr.slice(mid));

    return merge(left,rigth)
}

function merge(left, rigth){
    let result = []
    let i=0, j=0

    while(i < left.length && j < rigth.length){
        if(left[i] < rigth[j]){
            result.push(left[i])
            i++
        }else{
            result.push(rigth[j])
            j++
        }
    }

    return result.concat(left.slice(i)).concat(rigth.slice(j))
}


console.log(mergeSort(arr))