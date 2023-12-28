/**
 * @param {number[][]} matrix
 * @return {number[][]}
 */
var matrixRankTransform = function(matrix) {
    const m = matrix.length, n = matrix[0].length;
    const ans = Array.from({ length: m }, () => new Array(n).fill(0));
    const rowMax = new Int32Array(m), colMax = new Int32Array(n);
    // group cells by value
    const byValue = new Map();
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            const v = matrix[i][j];
            if (!byValue.has(v)) byValue.set(v, []);
            byValue.get(v).push([i, j]);
        }
    }
    const values = [...byValue.keys()].sort((a, b) => a - b);
    for (const v of values) {
        const cells = byValue.get(v);
        // union-find over cells of this value; connect if same row or col
        const parent = cells.map((_, idx) => idx);
        const find = x => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
        const rowFirst = new Map(), colFirst = new Map();
        for (let idx = 0; idx < cells.length; idx++) {
            const [r, c] = cells[idx];
            if (rowFirst.has(r)) parent[find(idx)] = find(rowFirst.get(r)); else rowFirst.set(r, idx);
            if (colFirst.has(c)) parent[find(idx)] = find(colFirst.get(c)); else colFirst.set(c, idx);
        }
        // per component, rank = 1 + max(rowMax/colMax across its cells)
        const compRank = new Map();
        for (let idx = 0; idx < cells.length; idx++) {
            const root = find(idx);
            const [r, c] = cells[idx];
            const cur = Math.max(rowMax[r], colMax[c]);
            compRank.set(root, Math.max(compRank.get(root) || 0, cur));
        }
        for (let idx = 0; idx < cells.length; idx++) {
            const root = find(idx);
            const rank = compRank.get(root) + 1;
            const [r, c] = cells[idx];
            ans[r][c] = rank;
            if (rank > rowMax[r]) rowMax[r] = rank;
            if (rank > colMax[c]) colMax[c] = rank;
        }
    }
    return ans;
};
