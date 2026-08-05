/**
 * @param {string[]} grid
 * @return {number}
 */
var shortestPathAllKeys = function(grid) {
    const m = grid.length;
    const n = grid[0].length;

    let start = 0;
    let keyCount = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            const ch = grid[r][c];
            if (ch === '@') start = r * n + c;
            else if (ch >= 'a' && ch <= 'f') keyCount++;
        }
    }
    const full = (1 << keyCount) - 1;

    const visited = new Uint8Array(m * n * (1 << keyCount));
    const startState = start * (1 << keyCount);
    visited[startState] = 1;
    let frontier = [startState];
    let dist = 0;
    const DR = [1, -1, 0, 0];
    const DC = [0, 0, 1, -1];

    while (frontier.length > 0) {
        const next = [];
        for (const state of frontier) {
            const mask = state & full;
            const cell = (state - mask) / (1 << keyCount);
            const r = Math.floor(cell / n);
            const c = cell % n;
            if (mask === full) return dist;

            for (let d = 0; d < 4; d++) {
                const nr = r + DR[d], nc = c + DC[d];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                const ch = grid[nr][nc];
                if (ch === '#') continue;

                let nmask = mask;
                if (ch >= 'A' && ch <= 'F') {
                    if (!(mask & (1 << (ch.charCodeAt(0) - 65)))) continue; // locked
                } else if (ch >= 'a' && ch <= 'f') {
                    nmask = mask | (1 << (ch.charCodeAt(0) - 97));
                }

                const nstate = (nr * n + nc) * (1 << keyCount) + nmask;
                if (!visited[nstate]) {
                    visited[nstate] = 1;
                    next.push(nstate);
                }
            }
        }
        frontier = next;
        dist++;
    }
    return -1;
};
