/**
 * @param {number[][]} grid
 * @return {number}
 */
// own binary heap — avoid the judge's preloaded global MinHeap name
class BinHeap {
    constructor() { this.a = []; }
    size() { return this.a.length; }
    push(x) {
        const a = this.a; a.push(x);
        let i = a.length - 1;
        while (i > 0) { const p = (i - 1) >> 1; if (a[i][0] < a[p][0]) { [a[i], a[p]] = [a[p], a[i]]; i = p; } else break; }
    }
    pop() {
        const a = this.a, top = a[0], last = a.pop();
        if (a.length) {
            a[0] = last; let i = 0; const n = a.length;
            while (true) {
                let l = 2 * i + 1, r = 2 * i + 2, s = i;
                if (l < n && a[l][0] < a[s][0]) s = l;
                if (r < n && a[r][0] < a[s][0]) s = r;
                if (s !== i) { [a[i], a[s]] = [a[s], a[i]]; i = s; } else break;
            }
        }
        return top;
    }
}
var minimumObstacles = function(grid) {
    const m = grid.length, n = grid[0].length;
    const dist = Array.from({ length: m }, () => new Array(n).fill(Infinity));
    dist[0][0] = 0;
    const h = new BinHeap();
    h.push([0, 0, 0]); // [cost, r, c]
    const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
    while (h.size()) {
        const [d, r, c] = h.pop();
        if (d > dist[r][c]) continue;
        if (r === m - 1 && c === n - 1) return d;
        for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
            const nd = d + grid[nr][nc];
            if (nd < dist[nr][nc]) { dist[nr][nc] = nd; h.push([nd, nr, nc]); }
        }
    }
    return dist[m - 1][n - 1];
};
