/**
 * @param {character[][]} grid
 * @return {boolean}
 */
var containsCycle = function(grid) {
    const m = grid.length, n = grid[0].length;
    const parent = new Int32Array(m * n);
    for (let i = 0; i < parent.length; i++) parent[i] = i;
    const find = x => {
        while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; }
        return x;
    };
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            const id = i * n + j;
            if (i > 0 && grid[i - 1][j] === grid[i][j]) {
                const a = find(id), b = find((i - 1) * n + j);
                if (a === b) return true;
                parent[a] = b;
            }
            if (j > 0 && grid[i][j - 1] === grid[i][j]) {
                const a = find(id), b = find(i * n + j - 1);
                if (a === b) return true;
                parent[a] = b;
            }
        }
    }
    return false;
};
