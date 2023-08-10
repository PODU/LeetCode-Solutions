/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var shortestPath = function(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    if (k >= m + n - 2) return m + n - 2;

    const bestK = new Int16Array(m * n).fill(-1);
    bestK[0] = k;
    let frontier = [[0, 0, k]];
    let steps = 0;

    while (frontier.length > 0) {
        const next = [];
        steps++;
        for (const [r, c, budget] of frontier) {
            for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {
                const nr = r + dr, nc = c + dc;
                if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                const nk = budget - grid[nr][nc];
                if (nk < 0 || bestK[nr * n + nc] >= nk) continue;
                if (nr === m - 1 && nc === n - 1) return steps;
                bestK[nr * n + nc] = nk;
                next.push([nr, nc, nk]);
            }
        }
        frontier = next;
    }
    return m === 1 && n === 1 ? 0 : -1;
};
