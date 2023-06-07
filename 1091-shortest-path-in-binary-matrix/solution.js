/**
 * @param {number[][]} grid
 * @return {number}
 */
var shortestPathBinaryMatrix = function(grid) {
    const n = grid.length;
    if (grid[0][0] !== 0 || grid[n - 1][n - 1] !== 0) return -1;
    if (n === 1) return 1;

    grid[0][0] = 1; // mark visited
    let frontier = [0];
    let dist = 1;

    while (frontier.length > 0) {
        const next = [];
        for (const cell of frontier) {
            const r = Math.floor(cell / n), c = cell % n;
            for (let dr = -1; dr <= 1; dr++) {
                for (let dc = -1; dc <= 1; dc++) {
                    if (dr === 0 && dc === 0) continue;
                    const nr = r + dr, nc = c + dc;
                    if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue;
                    if (grid[nr][nc] !== 0) continue;
                    if (nr === n - 1 && nc === n - 1) return dist + 1;
                    grid[nr][nc] = 1;
                    next.push(nr * n + nc);
                }
            }
        }
        frontier = next;
        dist++;
    }
    return -1;
};
