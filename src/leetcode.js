var carPooling = function (trips, capacity) {
    let sortedTrips = trips.sort((a, b) => a[1] - b[1])
    console.log(sortedTrips)
    let cap = 0
    let heap = new Heap()
    for (let i = 0; i < trips.length; i++) {
        cap += trips[i][0]
        while (heap.size > 0 && heap.heap[0][0] <= trips[i][1]) {
            let pop = heap.heap.pop()
            heap.size--
        }
        heap.push([trips[i][2], trips[i][0]])
        if (cap > capacity) return false
        console.log(heap)
    }
    return true

};

class Heap {
    constructor() {
        this.heap = []
        this.size = 0
    }
    push(arr) {
        let temp = []
        while (this.size > 0 && this.heap[0][0] < arr[0]) {
            temp.unshift(this.heap.pop())
            this.size--
        }
        this.heap.push(arr)
        this.size++
        for (let i = 0; i < temp.length; i++) {
            this.heap.push(temp[i])
            this.size++
        }
    }
}

let trips = [[2, 1, 5], [4, 6, 7]], capacity = 5
console.log(carPooling(trips, capacity))