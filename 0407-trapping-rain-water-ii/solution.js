/**
 * @param {number[][]} heightMap
 * @return {number}
 */
var trapRainWater = function(heightMap) {
    const m = heightMap.length;
    if (m < 3) return 0;
    const n = heightMap[0].length;
    if (n < 3) return 0;

    // inline binary min-heap over entries [height, r, c]
    const heap = [];
    const swap = (i, j) => { const t = heap[i]; heap[i] = heap[j]; heap[j] = t; };
    const push = (item) => {
        heap.push(item);
        let i = heap.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p][0] <= heap[i][0]) break;
            swap(i, p);
            i = p;
        }
    };
    const pop = () => {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) {
            heap[0] = last;
            let i = 0;
            const len = heap.length;
            while (true) {
                const l = 2 * i + 1;
                const r = 2 * i + 2;
                let smallest = i;
                if (l < len && heap[l][0] < heap[smallest][0]) smallest = l;
                if (r < len && heap[r][0] < heap[smallest][0]) smallest = r;
                if (smallest === i) break;
                swap(i, smallest);
                i = smallest;
            }
        }
        return top;
    };

    const visited = Array.from({ length: m }, () => new Array(n).fill(false));

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (r === 0 || r === m - 1 || c === 0 || c === n - 1) {
                visited[r][c] = true;
                push([heightMap[r][c], r, c]);
            }
        }
    }

    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    let water = 0;

    while (heap.length > 0) {
        const [h, r, c] = pop();
        for (const [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr < 0 || nr >= m || nc < 0 || nc >= n || visited[nr][nc]) continue;
            visited[nr][nc] = true;
            const nh = heightMap[nr][nc];
            if (nh < h) water += h - nh;
            push([Math.max(h, nh), nr, nc]);
        }
    }

    return water;
};
