/**
 * @param {number} rows
 * @param {number} cols
 * @param {number} rStart
 * @param {number} cStart
 * @return {number[][]}
 */
// simulate. Segment lengths grow 1,1,2,2,3,3,... turning right after
var spiralMatrixIII = function(rows, cols, rStart, cStart) {
    const total = rows * cols;
    const out = [[rStart, cStart]];
    const DR = [0, 1, 0, -1];
    const DC = [1, 0, -1, 0];

    let r = rStart, c = cStart;
    let dir = 0;
    let segLen = 1;

    while (out.length < total) {
        for (let rep = 0; rep < 2 && out.length < total; rep++) {
            for (let s = 0; s < segLen && out.length < total; s++) {
                r += DR[dir];
                c += DC[dir];
                if (r >= 0 && r < rows && c >= 0 && c < cols) {
                    out.push([r, c]);
                }
            }
            dir = (dir + 1) % 4;
        }
        segLen++;
    }
    return out;
};
