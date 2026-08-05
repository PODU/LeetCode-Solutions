/**
 * @param {number[][]} mat
 * @param {number} k
 * @return {number}
 */
var kthSmallest = function(mat, k) {
    let sums = [0];
    for (const row of mat) {
        const next = [];
        for (const s of sums) {
            for (const v of row) {
                next.push(s + v);
            }
        }
        next.sort((a, b) => a - b);
        sums = next.slice(0, k);
    }
    return sums[k - 1];
};
