let twoDARRAY = []
// x for the first array item
// y for the second array item
for (let i = 0; i < 8; i++) {
    twoDARRAY[i] = new Array(8).fill(0)
}
function knighMoves(start, end) {
    let queue = []
    let visited = new Set()
    let prev = new Map()
    visited.add(JSON.stringify(start))

    queue.push(start)
    while (queue.length != 0) {

        if ((queue[0][0] !== end[0] || queue[0][1] !== end[1]) == false) {
            break;
        }
        // QUADRANT 1 ===========================================================================================   
        if ((queue[0][0] + 1 < 8 && queue[0][1] + 2 < 8) && !visited.has(JSON.stringify([queue[0][0] + 1, queue[0][1] + 2]))) {
            visited.add(JSON.stringify([queue[0][0] + 1, queue[0][1] + 2]))
            queue.push([queue[0][0] + 1, queue[0][1] + 2])
            prev.set(JSON.stringify([queue[0][0] + 1, queue[0][1] + 2]), JSON.stringify(queue[0]))
        }
        if ((queue[0][0] + 2 < 8 && queue[0][1] + 1 < 8) && !visited.has(JSON.stringify([queue[0][0] + 2, queue[0][1] + 1]))) {
            visited.add(JSON.stringify([queue[0][0] + 2, queue[0][1] + 1]))
            queue.push([queue[0][0] + 2, queue[0][1] + 1])
            prev.set(JSON.stringify([queue[0][0] + 2, queue[0][1] + 1]), JSON.stringify(queue[0]))
        }
        // QUADRANT 2 ===========================================================================================   
        if ((queue[0][0] - 1 >= 0 && queue[0][1] + 2 < 8) && !visited.has(JSON.stringify([queue[0][0] - 1, queue[0][1] + 2]))) {
            visited.add(JSON.stringify([queue[0][0] - 1, queue[0][1] + 2]))
            queue.push([queue[0][0] - 1, queue[0][1] + 2])
            prev.set(JSON.stringify([queue[0][0] - 1, queue[0][1] + 2]), JSON.stringify(queue[0]))
        }
        if ((queue[0][0] - 2 >= 0 && queue[0][1] + 1 < 8) && !visited.has(JSON.stringify([queue[0][0] - 2, queue[0][1] + 1]))) {
            visited.add(JSON.stringify([queue[0][0] - 2, queue[0][1] + 1]))
            queue.push([queue[0][0] - 2, queue[0][1] + 1])
            prev.set(JSON.stringify([queue[0][0] - 2, queue[0][1] + 1]), JSON.stringify(queue[0]))
        }
        // QUADRANT 3 ===========================================================================================   
        if ((queue[0][0] - 1 >= 0 && queue[0][1] - 2 >= 0) && !visited.has(JSON.stringify([queue[0][0] - 1, queue[0][1] - 2]))) {
            visited.add(JSON.stringify([queue[0][0] - 1, queue[0][1] - 2]))
            queue.push([queue[0][0] - 1, queue[0][1] - 2])
            prev.set(JSON.stringify([queue[0][0] - 1, queue[0][1] - 2]), JSON.stringify(queue[0]))
        }
        if ((queue[0][0] - 2 >= 0 && queue[0][1] - 1 >= 0) && !visited.has(JSON.stringify([queue[0][0] - 2, queue[0][1] - 1]))) {
            visited.add(JSON.stringify([queue[0][0] - 2, queue[0][1] - 1]))
            queue.push([queue[0][0] - 2, queue[0][1] - 1])
            prev.set(JSON.stringify([queue[0][0] - 2, queue[0][1] - 1]), JSON.stringify(queue[0]))
        }
        // QUADRANT 4 ===========================================================================================
        if ((queue[0][0] + 1 < 8 && queue[0][1] - 2 >= 0) && !visited.has(JSON.stringify([queue[0][0] + 1, queue[0][1] - 2]))) {
            visited.add(JSON.stringify([queue[0][0] + 1, queue[0][1] - 2]))
            queue.push([queue[0][0] + 1, queue[0][1] - 2])
            prev.set(JSON.stringify([queue[0][0] + 1, queue[0][1] - 2]), JSON.stringify(queue[0]))
        }
        if ((queue[0][0] + 2 < 8 && queue[0][1] - 1 >= 0) && !visited.has(JSON.stringify([queue[0][0] + 2, queue[0][1] - 1]))) {
            visited.add(JSON.stringify([queue[0][0] + 2, queue[0][1] + 1]))
            queue.push([queue[0][0] + 2, queue[0][1] - 1])
            prev.set(JSON.stringify([queue[0][0] + 2, queue[0][1] - 1]), JSON.stringify(queue[0]))
        }
        queue.shift()

    }

    let curr=JSON.stringify(end)
    let arr= [curr]
    while(prev.get(curr)){
        arr.push(prev.get(curr))
        curr = prev.get(curr)
    }
    arr.reverse()

    console.log("=> You made it in "+ (arr.length-1) + " moves! Here's your path:")
    for(let item of arr)
        console.log(item)
}


knighMoves([0,0], [7, 7])