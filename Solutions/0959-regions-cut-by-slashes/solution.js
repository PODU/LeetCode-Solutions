/**
 * @param {string[]} grid
 * @return {number}
 */
var regionsBySlashes = function(grid) {
    const n = grid.length;
    const size = n * n * 4;
    const parent = new Int32Array(size);
    for (let i = 0; i < size; i++) parent[i] = i;
    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    const union = (a, b) => {
        const ra = find(a), rb = find(b);
        if (ra !== rb) parent[ra] = rb;
    };

    const id = (r, c, t) => (r * n + c) * 4 + t;

    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            const ch = grid[r][c];
            if (ch === '/') {
                union(id(r, c, 0), id(r, c, 3));
                union(id(r, c, 1), id(r, c, 2));
            } else if (ch === '\\') {
                union(id(r, c, 0), id(r, c, 1));
                union(id(r, c, 2), id(r, c, 3));
            } else {
                union(id(r, c, 0), id(r, c, 1));
                union(id(r, c, 1), id(r, c, 2));
                union(id(r, c, 2), id(r, c, 3));
            }
            if (c + 1 < n) union(id(r, c, 1), id(r, c + 1, 3));
            if (r + 1 < n) union(id(r, c, 2), id(r + 1, c, 0));
        }
    }

    let regions = 0;
    for (let i = 0; i < size; i++) {
        if (find(i) === i) regions++;
    }
    return regions;
};
