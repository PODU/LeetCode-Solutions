/**
 * @param {number} k
 * @param {number} w
 * @param {number[]} profits
 * @param {number[]} capital
 * @return {number}
 */
// pair each project as (capital, profit) and sort by capital ascending
var findMaximizedCapital = function(k, w, profits, capital) {
    const n = profits.length;
    const projects = new Array(n);
    for (let i = 0; i < n; i++) projects[i] = [capital[i], profits[i]];
    projects.sort((a, b) => a[0] - b[0]);

    // binary max-heap of profits
    const heap = [];
    const push = (x) => {
        heap.push(x);
        let i = heap.length - 1;
        while (i > 0) {
            const parent = (i - 1) >> 1;
            if (heap[parent] >= heap[i]) break;
            [heap[parent], heap[i]] = [heap[i], heap[parent]];
            i = parent;
        }
    };
    const pop = () => {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) {
            heap[0] = last;
            let i = 0;
            const size = heap.length;
            while (true) {
                const l = 2 * i + 1;
                const r = 2 * i + 2;
                let largest = i;
                if (l < size && heap[l] > heap[largest]) largest = l;
                if (r < size && heap[r] > heap[largest]) largest = r;
                if (largest === i) break;
                [heap[largest], heap[i]] = [heap[i], heap[largest]];
                i = largest;
            }
        }
        return top;
    };

    let ptr = 0;
    for (let round = 0; round < k; round++) {
        while (ptr < n && projects[ptr][0] <= w) {
            push(projects[ptr][1]);
            ptr++;
        }
        if (heap.length === 0) break;
        w += pop();
    }
    return w;
};
