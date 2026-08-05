/**
 * @param {number[][]} grid
 * @return {number}
 */
// multi-source BFS from every land cell; the last level reached is
var maxDistance = function(grid) {
    const n = grid.length;
    let frontier = [];
    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) frontier.push(r * n + c);
        }
    }
    if (frontier.length === 0 || frontier.length === n * n) return -1;

    let dist = -1;
    while (frontier.length > 0) {
        const next = [];
        for (const cell of frontier) {
            const r = Math.floor(cell / n), c = cell % n;
            for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
                const nr = r + dr, nc = c + dc;
                if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue;
                if (grid[nr][nc] !== 0) continue;
                grid[nr][nc] = 2;
                next.push(nr * n + nc);
            }
        }
        frontier = next;
        dist++;
    }
    return dist === 0 ? -1 : dist;
};
