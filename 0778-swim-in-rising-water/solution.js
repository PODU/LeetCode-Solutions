/**
 * @param {number[][]} grid
 * @return {number}
 */
var swimInWater = function(grid) {
    const n = grid.length;

    // binary min-heap of [cost, row, col]
    const heap = [];
    const push = (item) => {
        heap.push(item);
        let i = heap.length - 1;
        while (i > 0) {
            const parent = (i - 1) >> 1;
            if (heap[parent][0] <= heap[i][0]) break;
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
                let smallest = i;
                if (l < size && heap[l][0] < heap[smallest][0]) smallest = l;
                if (r < size && heap[r][0] < heap[smallest][0]) smallest = r;
                if (smallest === i) break;
                [heap[smallest], heap[i]] = [heap[i], heap[smallest]];
                i = smallest;
            }
        }
        return top;
    };

    const visited = new Uint8Array(n * n);
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    push([grid[0][0], 0, 0]);
    visited[0] = 1;

    while (heap.length > 0) {
        const [cost, r, c] = pop();
        if (r === n - 1 && c === n - 1) return cost;
        for (const [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue;
            const idx = nr * n + nc;
            if (visited[idx]) continue;
            visited[idx] = 1;
            push([Math.max(cost, grid[nr][nc]), nr, nc]);
        }
    }

    return -1;
};
