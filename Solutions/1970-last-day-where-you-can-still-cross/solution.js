/**
 * @param {number} row
 * @param {number} col
 * @param {number[][]} cells
 * @return {number}
 */
// "Can we cross on day d?" is monotonic — feasibility only worsens as
var latestDayToCross = function(row, col, cells) {
    const n = row * col;
    const day = new Int32Array(n); // 1-based day each cell floods
    for (let i = 0; i < cells.length; i++) {
        day[(cells[i][0] - 1) * col + (cells[i][1] - 1)] = i + 1;
    }
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    const can = (d) => {
        const vis = new Uint8Array(n);
        const q = [];
        for (let c = 0; c < col; c++) {
            const id = c; // row 0
            if (day[id] > d) { vis[id] = 1; q.push(id); }
        }
        for (let h = 0; h < q.length; h++) {
            const id = q[h];
            const r = (id / col) | 0, c = id % col;
            if (r === row - 1) return true;
            for (const [dr, dc] of dirs) {
                const nr = r + dr, nc = c + dc;
                if (nr < 0 || nr >= row || nc < 0 || nc >= col) continue;
                const nid = nr * col + nc;
                if (!vis[nid] && day[nid] > d) { vis[nid] = 1; q.push(nid); }
            }
        }
        return false;
    };
    let lo = 1, hi = n, ans = 0;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (can(mid)) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    return ans;
};
