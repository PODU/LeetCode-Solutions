/**
 * @param {number[][]} grid
 * @return {number}
 */
// flood-fill (iterative DFS) every land cell connected to the
var numEnclaves = function(grid) {
    const m = grid.length;
    const n = grid[0].length;

    const stack = [];
    const sink = (r, c) => {
        if (r < 0 || r >= m || c < 0 || c >= n || grid[r][c] !== 1) return;
        grid[r][c] = 0;
        stack.push(r * n + c);
    };

    for (let r = 0; r < m; r++) {
        sink(r, 0);
        sink(r, n - 1);
    }
    for (let c = 0; c < n; c++) {
        sink(0, c);
        sink(m - 1, c);
    }
    while (stack.length > 0) {
        const cell = stack.pop();
        const r = Math.floor(cell / n), c = cell % n;
        sink(r + 1, c);
        sink(r - 1, c);
        sink(r, c + 1);
        sink(r, c - 1);
    }

    let count = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) count++;
        }
    }
    return count;
};
