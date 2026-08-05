/**
 * @param {number[][]} grid
 * @return {number}
 */
var shortestBridge = function(grid) {
    const n = grid.length;
    const DR = [1, -1, 0, 0];
    const DC = [0, 0, 1, -1];

    // mark first island as 2, collecting cells
    let frontier = [];
    const mark = (r, c) => {
        if (r < 0 || r >= n || c < 0 || c >= n || grid[r][c] !== 1) return;
        grid[r][c] = 2;
        frontier.push(r * n + c);
        for (let d = 0; d < 4; d++) mark(r + DR[d], c + DC[d]);
    };
    outer:
    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) {
                mark(r, c);
                break outer;
            }
        }
    }

    let flips = 0;
    while (frontier.length > 0) {
        const next = [];
        for (const cell of frontier) {
            const r = Math.floor(cell / n);
            const c = cell % n;
            for (let d = 0; d < 4; d++) {
                const nr = r + DR[d], nc = c + DC[d];
                if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue;
                if (grid[nr][nc] === 1) return flips;
                if (grid[nr][nc] === 0) {
                    grid[nr][nc] = 2;
                    next.push(nr * n + nc);
                }
            }
        }
        frontier = next;
        flips++;
    }
    return -1; // unreachable: two islands guaranteed
};
