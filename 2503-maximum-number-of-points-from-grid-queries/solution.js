/**
 * @param {number[][]} grid
 * @param {number[]} queries
 * @return {number[]}
 */
// A query with value q collects every cell reachable from the top-left through cells with
var maxPoints = function(grid, queries) {
    const m = grid.length, n = grid[0].length;
    class GQHeap {
        constructor() { this.a = []; }
        size() { return this.a.length; }
        peek() { return this.a[0]; }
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
                    let l = 2 * i + 1, r = 2 * i + 2, m2 = i;
                    if (l < s && a[l][0] < a[m2][0]) m2 = l;
                    if (r < s && a[r][0] < a[m2][0]) m2 = r;
                    if (m2 === i) break;
                    [a[m2], a[i]] = [a[i], a[m2]]; i = m2;
                }
            }
            return top;
        }
    }

    const k = queries.length;
    const order = queries.map((_, i) => i).sort((a, b) => queries[a] - queries[b]);
    const answer = new Array(k).fill(0);
    const visited = Array.from({ length: m }, () => new Array(n).fill(false));
    const heap = new GQHeap();
    heap.push([grid[0][0], 0, 0]);
    visited[0][0] = true;
    let count = 0;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const qi of order) {
        const q = queries[qi];
        while (heap.size() && heap.peek()[0] < q) {
            const [, r, c] = heap.pop();
            count++;
            for (const [dr, dc] of dirs) {
                const nr = r + dr, nc = c + dc;
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && !visited[nr][nc]) {
                    visited[nr][nc] = true;
                    heap.push([grid[nr][nc], nr, nc]);
                }
            }
        }
        answer[qi] = count;
    }
    return answer;
};
