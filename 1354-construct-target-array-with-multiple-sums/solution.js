/**
 * @param {number[]} target
 * @return {boolean}
 */
// work backwards — the largest element must have been the last
var isPossible = function(target) {
    if (target.length === 1) return target[0] === 1;

    // max-heap
    const heap = [];
    const push = (v) => {
        heap.push(v);
        let i = heap.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p] >= heap[i]) break;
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
                if (l < heap.length && heap[l] > heap[s]) s = l;
                if (r < heap.length && heap[r] > heap[s]) s = r;
                if (s === i) break;
                [heap[s], heap[i]] = [heap[i], heap[s]];
                i = s;
            }
        }
        return top;
    };

    let total = 0;
    for (const v of target) {
        total += v;
        push(v);
    }

    for (;;) {
        const top = pop();
        if (top === 1) return true; // everything else must be 1 too
        const rest = total - top;
        if (rest === 1) return true; // top reduces to 1 eventually
        if (rest === 0 || top <= rest) return false;
        const reduced = top % rest;
        if (reduced === 0) return false;
        total = rest + reduced;
        push(reduced);
    }
};
