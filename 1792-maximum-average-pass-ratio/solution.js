/**
 * @param {number[][]} classes
 * @param {number} extraStudents
 * @return {number}
 */
var maxAverageRatio = function(classes, extraStudents) {
    const gain = (p, t) => (p + 1) / (t + 1) - p / t;
    const heap = classes.map(([p, t]) => [gain(p, t), p, t]);
    const n = heap.length;
    const swap = (a, b) => { const x = heap[a]; heap[a] = heap[b]; heap[b] = x; };
    const up = (i) => { while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] >= heap[i][0]) break; swap(p, i); i = p; } };
    const down = (i) => {
        const m = heap.length;
        while (true) { let s = i, l = 2 * i + 1, r = l + 1;
            if (l < m && heap[l][0] > heap[s][0]) s = l;
            if (r < m && heap[r][0] > heap[s][0]) s = r;
            if (s === i) break; swap(s, i); i = s; }
    };
    for (let i = (n >> 1) - 1; i >= 0; i--) down(i);

    for (let e = 0; e < extraStudents; e++) {
        const top = heap[0];
        const p = top[1] + 1, t = top[2] + 1;
        heap[0] = [gain(p, t), p, t];
        down(0);
    }

    let sum = 0;
    for (const [, p, t] of heap) sum += p / t;
    return sum / n;
};
