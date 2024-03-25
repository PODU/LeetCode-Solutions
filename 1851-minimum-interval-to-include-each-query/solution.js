/**
 * @param {number[][]} intervals
 * @param {number[]} queries
 * @return {number[]}
 */
var minInterval = function(intervals, queries) {
    intervals.sort((a, b) => a[0] - b[0]);
    const q = queries.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]);

    const heap = [];
    const swap = (a, b) => { const x = heap[a]; heap[a] = heap[b]; heap[b] = x; };
    const up = (i) => { while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; swap(p, i); i = p; } };
    const down = () => { let i = 0; const m = heap.length;
        while (true) { let s = i, l = 2 * i + 1, r = l + 1;
            if (l < m && heap[l][0] < heap[s][0]) s = l; if (r < m && heap[r][0] < heap[s][0]) s = r;
            if (s === i) break; swap(s, i); i = s; } };
    const push = (x) => { heap.push(x); up(heap.length - 1); };
    const pop = () => { const t = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; down(); } return t; };

    const answer = new Array(queries.length);
    let ip = 0;
    for (const [val, qi] of q) {
        while (ip < intervals.length && intervals[ip][0] <= val) {
            const [l, r] = intervals[ip];
            push([r - l + 1, r]);
            ip++;
        }
        while (heap.length && heap[0][1] < val) pop();
        answer[qi] = heap.length ? heap[0][0] : -1;
    }
    return answer;
};
