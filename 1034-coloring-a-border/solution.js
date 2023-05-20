/**
 * @param {number[][]} grid
 * @param {number} row
 * @param {number} col
 * @param {number} color
 * @return {number[][]}
 */
var colorBorder = function(grid, row, col, color) {
    const m = grid.length;
    const n = grid[0].length;
    const original = grid[row][col];
    const visited = new Set();
    const border = [];

    const stack = [[row, col]];
    visited.add(row * n + col);
    while (stack.length > 0) {
        const [r, c] = stack.pop();
        let isBorder = false;
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nr = r + dr, nc = c + dc;
            if (nr < 0 || nr >= m || nc < 0 || nc >= n) {
                isBorder = true;
                continue;
            }
            if (grid[nr][nc] !== original && !visited.has(nr * n + nc)) {
                isBorder = true;
                continue;
            }
            if (grid[nr][nc] === original && !visited.has(nr * n + nc)) {
                visited.add(nr * n + nc);
                stack.push([nr, nc]);
            }
        }
        if (isBorder) border.push([r, c]);
    }

    for (const [r, c] of border) grid[r][c] = color;
    return grid;
};
