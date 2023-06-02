/**
 * @param {number[][]} matrix
 * @return {number}
 */
// two rows can be made uniform together iff equal or complementary
var maxEqualRowsAfterFlips = function(matrix) {
    const counts = new Map();
    let best = 0;
    for (const row of matrix) {
        const flip = row[0] === 1;
        let key = '';
        for (const v of row) {
            key += flip ? (v ^ 1) : v;
        }
        const c = (counts.get(key) || 0) + 1;
        counts.set(key, c);
        if (c > best) best = c;
    }
    return best;
};
