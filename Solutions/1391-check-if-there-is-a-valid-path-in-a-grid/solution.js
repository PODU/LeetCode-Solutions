/**
 * @param {number[][]} grid
 * @return {boolean}
 */
// BFS — move in a direction only if the current tile offers it
var hasValidPath = function(grid) {
    const m = grid.length;
    const n = grid[0].length;

    // directions: 0=left, 1=right, 2=up, 3=down
    const delta = [[0, -1], [0, 1], [-1, 0], [1, 0]];
    const opposite = [1, 0, 3, 2];
    const tileDirs = {
        1: [0, 1], 2: [2, 3], 3: [0, 3], 4: [1, 3], 5: [0, 2], 6: [1, 2],
    };

    const seen = new Uint8Array(m * n);
    seen[0] = 1;
    const queue = [0];
    for (let qi = 0; qi < queue.length; qi++) {
        const cur = queue[qi];
        if (cur === m * n - 1) return true;
        const r = Math.floor(cur / n), c = cur % n;
        for (const d of tileDirs[grid[r][c]]) {
            const nr = r + delta[d][0], nc = c + delta[d][1];
            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
            const next = nr * n + nc;
            if (seen[next]) continue;
            if (!tileDirs[grid[nr][nc]].includes(opposite[d])) continue;
            seen[next] = 1;
            queue.push(next);
        }
    }
    return m * n === 1;
};
