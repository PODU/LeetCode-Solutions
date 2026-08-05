/**
 * @param {number} n
 * @param {number[]} speed
 * @param {number[]} efficiency
 * @param {number} k
 * @return {number}
 */
var maxPerformance = function(n, speed, efficiency, k) {
    const order = Array.from({ length: n }, (_, i) => i)
        .sort((a, b) => efficiency[b] - efficiency[a]);

    // min-heap of speeds
    const heap = [];
    const push = (v) => {
        heap.push(v);
        let i = heap.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p] <= heap[i]) break;
            [heap[p], heap[i]] = [heap[i], heap[p]];
            i = p;
        }
    };
    const pop = () => {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) {
            heap[0] = last;
            let i = 0;
            for (;;) {
                const l = 2 * i + 1, r = 2 * i + 2;
                let s = i;
                if (l < heap.length && heap[l] < heap[s]) s = l;
                if (r < heap.length && heap[r] < heap[s]) s = r;
                if (s === i) break;
                [heap[s], heap[i]] = [heap[i], heap[s]];
                i = s;
            }
        }
        return top;
    };

    let sum = 0;
    let bestSum = 0, bestEff = 0, bestProd = 0;
    for (const i of order) {
        push(speed[i]);
        sum += speed[i];
        if (heap.length > k) sum -= pop();
        const prod = sum * efficiency[i];
        if (prod > bestProd) {
            bestProd = prod;
            bestSum = sum;
            bestEff = efficiency[i];
        }
    }
    return Number(BigInt(bestSum) * BigInt(bestEff) % 1000000007n);
};
