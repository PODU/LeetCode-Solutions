/**
 * @param {number[][]} grid
 * @return {number}
 */
// BFS by number of visited cells. From (i,j) you may jump to any cell in its row within the
var minimumVisitedCells = function(grid) {
    const m = grid.length, n = grid[0].length;
    // rowNext[i][c] union-find over columns 0..n ; colNext[j][r] over rows 0..m
    const rowNext = Array.from({ length: m }, () => { const a = new Int32Array(n + 1); for (let c = 0; c <= n; c++) a[c] = c; return a; });
    const colNext = Array.from({ length: n }, () => { const a = new Int32Array(m + 1); for (let r = 0; r <= m; r++) a[r] = r; return a; });
    const findRow = (i, c) => { const a = rowNext[i]; while (a[c] !== c) { a[c] = a[a[c]]; c = a[c]; } return c; };
    const findCol = (j, r) => { const a = colNext[j]; while (a[r] !== r) { a[r] = a[a[r]]; r = a[r]; } return r; };

    const dist = Array.from({ length: m }, () => new Int32Array(n).fill(0));
    const remove = (r, c) => { rowNext[r][c] = c + 1; colNext[c][r] = r + 1; };

    dist[0][0] = 1;
    remove(0, 0);
    let queue = [[0, 0]];
    while (queue.length) {
        const next = [];
        for (const [i, j] of queue) {
            const d = dist[i][j];
            if (i === m - 1 && j === n - 1) return d;
            const g = grid[i][j];
            // rightward: columns (j, j+g]
            const maxC = Math.min(n - 1, j + g);
            let c = findRow(i, j + 1);
            while (c <= maxC) {
                dist[i][c] = d + 1;
                remove(i, c);
                next.push([i, c]);
                c = findRow(i, c);
            }
            const maxR = Math.min(m - 1, i + g);
            let r = findCol(j, i + 1);
            while (r <= maxR) {
                dist[r][j] = d + 1;
                remove(r, j);
                next.push([r, j]);
                r = findCol(j, r);
            }
        }
        queue = next;
    }
    return dist[m - 1][n - 1] > 0 ? dist[m - 1][n - 1] : -1;
};
