/**
 * @param {number[][]} grid
 * @return {number}
 */
var minCost = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    const dist = new Array(m * n).fill(Infinity);
    dist[0] = 0;
    // deque via two stacks pattern: use array with unshift/push (sizes are
    // small enough: mn <= 1e4)
    const deque = [0];

    while (deque.length > 0) {
        const cur = deque.shift();
        const r = Math.floor(cur / n), c = cur % n;
        for (let d = 0; d < 4; d++) {
            const nr = r + dirs[d][0], nc = c + dirs[d][1];
            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
            const cost = grid[r][c] === d + 1 ? 0 : 1;
            const next = nr * n + nc;
            if (dist[cur] + cost < dist[next]) {
                dist[next] = dist[cur] + cost;
                if (cost === 0) deque.unshift(next);
                else deque.push(next);
            }
        }
    }
    return dist[m * n - 1];
};
