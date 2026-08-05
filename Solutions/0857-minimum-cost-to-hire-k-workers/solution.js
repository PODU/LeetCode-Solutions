/**
 * @param {number[]} quality
 * @param {number[]} wage
 * @param {number} k
 * @return {number}
 */
var mincostToHireWorkers = function(quality, wage, k) {
    const n = quality.length;
    const order = Array.from({ length: n }, (_, i) => i)
        .sort((a, b) => wage[a] / quality[a] - wage[b] / quality[b]);

    // max-heap of qualities (closure-based, no top-level class)
    const heap = [];
    const push = (v) => {
        heap.push(v);
        let i = heap.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p] >= heap[i]) break;
            const t = heap[p]; heap[p] = heap[i]; heap[i] = t;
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
                const l = 2 * i + 1, r = l + 1;
                let m = i;
                if (l < heap.length && heap[l] > heap[m]) m = l;
                if (r < heap.length && heap[r] > heap[m]) m = r;
                if (m === i) break;
                const t = heap[m]; heap[m] = heap[i]; heap[i] = t;
                i = m;
            }
        }
        return top;
    };

    let qSum = 0;
    let best = Infinity;
    for (const i of order) {
        push(quality[i]);
        qSum += quality[i];
        if (heap.length > k) qSum -= pop();
        if (heap.length === k) {
            best = Math.min(best, qSum * (wage[i] / quality[i]));
        }
    }
    return best;
};
