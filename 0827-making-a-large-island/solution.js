/**
 * @param {number[][]} grid
 * @return {number}
 */
var largestIsland = function(grid) {
    const n = grid.length;
    const sizes = new Map();
    let id = 2;

    const fill = (sr, sc, islandId) => {
        let size = 0;
        const stack = [[sr, sc]];
        grid[sr][sc] = islandId;
        while (stack.length) {
            const [r, c] = stack.pop();
            size++;
            const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
            for (const [dr, dc] of dirs) {
                const nr = r + dr, nc = c + dc;
                if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] === 1) {
                    grid[nr][nc] = islandId;
                    stack.push([nr, nc]);
                }
            }
        }
        return size;
    };

    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) {
                sizes.set(id, fill(r, c, id));
                id++;
            }
        }
    }

    let max = 0;
    let hasZero = false;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 0) {
                hasZero = true;
                const seen = new Set();
                let total = 1;
                for (const [dr, dc] of dirs) {
                    const nr = r + dr, nc = c + dc;
                    if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
                        const nid = grid[nr][nc];
                        if (nid >= 2 && !seen.has(nid)) {
                            seen.add(nid);
                            total += sizes.get(nid);
                        }
                    }
                }
                if (total > max) max = total;
            }
        }
    }

    return hasZero ? max : n * n;
};
