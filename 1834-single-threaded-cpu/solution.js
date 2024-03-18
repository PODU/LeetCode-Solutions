/**
 * @param {number[][]} tasks
 * @return {number[]}
 */
var getOrder = function(tasks) {
    const n = tasks.length;
    const order = tasks.map((t, i) => [t[0], t[1], i]).sort((a, b) => a[0] - b[0]);

    // min-heap of [processingTime, index]
    const heap = [];
    const swap = (a, b) => { const x = heap[a]; heap[a] = heap[b]; heap[b] = x; };
    const less = (a, b) => heap[a][0] !== heap[b][0] ? heap[a][0] < heap[b][0] : heap[a][1] < heap[b][1];
    const up = (i) => { while (i > 0) { const p = (i - 1) >> 1; if (!less(i, p)) break; swap(i, p); i = p; } };
    const down = () => { let i = 0; const m = heap.length;
        while (true) { let s = i, l = 2 * i + 1, r = l + 1;
            if (l < m && less(l, s)) s = l; if (r < m && less(r, s)) s = r;
            if (s === i) break; swap(s, i); i = s; } };
    const push = (x) => { heap.push(x); up(heap.length - 1); };
    const pop = () => { const t = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; down(); } return t; };

    const result = new Array(n);
    let time = 0, idx = 0, out = 0;
    while (out < n) {
        while (idx < n && order[idx][0] <= time) { push([order[idx][1], order[idx][2]]); idx++; }
        if (heap.length === 0) { time = order[idx][0]; continue; }
        const [proc, i] = pop();
        time += proc;
        result[out++] = i;
    }
    return result;
};
