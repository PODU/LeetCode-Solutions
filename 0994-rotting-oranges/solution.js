/**
 * @param {number[][]} grid
 * @return {number}
 */
var orangesRotting = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    let fresh = 0;
    let frontier = [];

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) fresh++;
            else if (grid[r][c] === 2) frontier.push(r * n + c);
        }
    }
    if (fresh === 0) return 0;

    const DR = [1, -1, 0, 0];
    const DC = [0, 0, 1, -1];
    let minutes = 0;

    while (frontier.length > 0 && fresh > 0) {
        const next = [];
        for (const cell of frontier) {
            const r = Math.floor(cell / n);
            const c = cell % n;
            for (let d = 0; d < 4; d++) {
                const nr = r + DR[d], nc = c + DC[d];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                if (grid[nr][nc] === 1) {
                    grid[nr][nc] = 2;
                    fresh--;
                    next.push(nr * n + nc);
                }
            }
        }
        frontier = next;
        minutes++;
    }
    return fresh === 0 ? minutes : -1;
};
