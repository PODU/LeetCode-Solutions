/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} guards
 * @param {number[][]} walls
 * @return {number}
 */
// mark guards (G) and walls (W) on the grid. From each guard, cast rays in
var countUnguarded = function(m, n, guards, walls) {
    const EMPTY = 0, GUARDED = 1, GUARD = 2, WALL = 3;
    const grid = Array.from({ length: m }, () => new Uint8Array(n));
    for (const [r, c] of guards) grid[r][c] = GUARD;
    for (const [r, c] of walls) grid[r][c] = WALL;

    const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
    for (const [gr, gc] of guards) {
        for (const [dr, dc] of dirs) {
            let r = gr + dr, c = gc + dc;
            while (r >= 0 && r < m && c >= 0 && c < n && grid[r][c] !== WALL && grid[r][c] !== GUARD) {
                if (grid[r][c] === EMPTY) grid[r][c] = GUARDED;
                r += dr; c += dc;
            }
        }
    }
    let count = 0;
    for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (grid[r][c] === EMPTY) count++;
    return count;
};
