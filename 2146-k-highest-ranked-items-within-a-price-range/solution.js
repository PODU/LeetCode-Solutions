/**
 * @param {number[][]} grid
 * @param {number[]} pricing
 * @param {number[]} start
 * @param {number} k
 * @return {number[][]}
 */
// BFS from start over passable cells (non-wall) gives the shortest distance
var highestRankedKItems = function(grid, pricing, start, k) {
    const m = grid.length, n = grid[0].length;
    const [low, high] = pricing;
    const [sr, sc] = start;
    const vis = Array.from({ length: m }, () => new Array(n).fill(false));
    const items = [];
    const q = [[sr, sc, 0]];
    vis[sr][sc] = true;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (let h = 0; h < q.length; h++) {
        const [r, c, d] = q[h];
        const price = grid[r][c];
        if (price >= 2 && price >= low && price <= high) items.push([d, price, r, c]);
        for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && !vis[nr][nc] && grid[nr][nc] !== 0) {
                vis[nr][nc] = true;
                q.push([nr, nc, d + 1]);
            }
        }
    }
    items.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2] || a[3] - b[3]);
    return items.slice(0, k).map((x) => [x[2], x[3]]);
};
