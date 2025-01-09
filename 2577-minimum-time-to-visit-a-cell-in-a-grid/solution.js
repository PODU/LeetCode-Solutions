/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumTime = function(grid) {
    const m = grid.length, n = grid[0].length;
    if (grid[0][1] > 1 && grid[1][0] > 1) return -1;

    class GHeap {
        constructor() { this.a = []; }
        get size() { return this.a.length; }
        push(v) {
            const a = this.a; a.push(v);
            let i = a.length - 1;
            while (i > 0) { const p = (i - 1) >> 1; if (a[p][0] <= a[i][0]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; }
        }
        pop() {
            const a = this.a, top = a[0], last = a.pop();
            if (a.length) {
                a[0] = last; let i = 0; const s = a.length;
                while (true) {
                    let l = 2 * i + 1, r = 2 * i + 2, b = i;
                    if (l < s && a[l][0] < a[b][0]) b = l;
                    if (r < s && a[r][0] < a[b][0]) b = r;
                    if (b === i) break;
                    [a[b], a[i]] = [a[i], a[b]]; i = b;
                }
            }
            return top;
        }
    }

    const dist = Array.from({ length: m }, () => new Array(n).fill(Infinity));
    dist[0][0] = 0;
    const heap = new GHeap();
    heap.push([0, 0, 0]);
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    while (heap.size) {
        const [t, r, c] = heap.pop();
        if (r === m - 1 && c === n - 1) return t;
        if (t > dist[r][c]) continue;
        for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
            let nt = t + 1;
            const g = grid[nr][nc];
            if (g > nt) nt = g + ((g - nt) % 2 === 0 ? 0 : 1);
            if (nt < dist[nr][nc]) { dist[nr][nc] = nt; heap.push([nt, nr, nc]); }
        }
    }
    return -1;
};
