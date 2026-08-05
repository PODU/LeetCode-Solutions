/**
 * @param {number[][]} edges
 * @param {number} maxMoves
 * @param {number} n
 * @return {number}
 */
var reachableNodes = function(edges, maxMoves, n) {
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v, c] of edges) {
        adj[u].push([v, c + 1]);
        adj[v].push([u, c + 1]);
    }

    // min-heap of [dist, node] (closure-based)
    const heap = [];
    const push = (item) => {
        heap.push(item);
        let i = heap.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p][0] <= heap[i][0]) break;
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
                if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
                if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
                if (m === i) break;
                const t = heap[m]; heap[m] = heap[i]; heap[i] = t;
                i = m;
            }
        }
        return top;
    };

    const dist = new Array(n).fill(Infinity);
    dist[0] = 0;
    push([0, 0]);
    while (heap.length > 0) {
        const [d, u] = pop();
        if (d > dist[u]) continue;
        for (const [v, w] of adj[u]) {
            const nd = d + w;
            if (nd < dist[v]) {
                dist[v] = nd;
                push([nd, v]);
            }
        }
    }

    let count = 0;
    for (let u = 0; u < n; u++) {
        if (dist[u] <= maxMoves) count++;
    }
    for (const [u, v, c] of edges) {
        const fromU = dist[u] < Infinity ? Math.max(0, maxMoves - dist[u]) : 0;
        const fromV = dist[v] < Infinity ? Math.max(0, maxMoves - dist[v]) : 0;
        count += Math.min(c, fromU + fromV);
    }
    return count;
};
