/**
 * @param {number[][]} land
 * @return {number[][]}
 */
// each group is a solid rectangle isolated from others, so its top-left
var findFarmland = function(land) {
    const m = land.length, n = land[0].length;
    const res = [];
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (land[i][j] === 1 &&
                (i === 0 || land[i - 1][j] === 0) &&
                (j === 0 || land[i][j - 1] === 0)) {
                let r = i; while (r + 1 < m && land[r + 1][j] === 1) r++;
                let c = j; while (c + 1 < n && land[i][c + 1] === 1) c++;
                res.push([i, j, r, c]);
            }
        }
    }
    return res;
};
