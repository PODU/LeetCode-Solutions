/**
 * @param {number[][]} grid
 * @return {number}
 */
var maximumMinutes = function(grid) {
    const m = grid.length, n = grid[0].length;
    const INF = Infinity;
    const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    const fireTime = Array.from({ length: m }, () => new Array(n).fill(INF));
    let q = [];
    for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (grid[r][c] === 1) { fireTime[r][c] = 0; q.push([r, c]); }
    let t = 0;
    while (q.length) {
        const nq = [];
        t++;
        for (const [r, c] of q) {
            for (const [dr, dc] of dirs) {
                const nr = r + dr, nc = c + dc;
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] === 0 && fireTime[nr][nc] === INF) {
                    fireTime[nr][nc] = t; nq.push([nr, nc]);
                }
            }
        }
        q = nq;
    }

    const canEscape = (w) => {
        if (w >= fireTime[0][0]) return false; // burned while waiting at start
        const dist = Array.from({ length: m }, () => new Int32Array(n).fill(-1));
        dist[0][0] = 0;
        let queue = [[0, 0]], head = 0;
        while (head < queue.length) {
            const [r, c] = queue[head++];
            const nt = w + dist[r][c] + 1;
            for (const [dr, dc] of dirs) {
                const nr = r + dr, nc = c + dc;
                if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                if (grid[nr][nc] !== 0 || dist[nr][nc] !== -1) continue;
                if (nr === m - 1 && nc === n - 1) {
                    if (nt <= fireTime[nr][nc]) return true;
                    continue;
                }
                if (nt < fireTime[nr][nc]) { dist[nr][nc] = dist[r][c] + 1; queue.push([nr, nc]); }
            }
        }
        return false;
    };

    let lo = 0, hi = 1000000000, ans = -1;
    while (lo <= hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (canEscape(mid)) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    return ans;
};
