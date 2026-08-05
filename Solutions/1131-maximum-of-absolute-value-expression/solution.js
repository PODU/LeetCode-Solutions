/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number}
 */
// expand absolute values — the expression equals the max over the
var maxAbsValExpr = function(arr1, arr2) {
    const n = arr1.length;
    let best = 0;
    for (const s1 of [1, -1]) {
        for (const s2 of [1, -1]) {
            let min = Infinity, max = -Infinity;
            for (let i = 0; i < n; i++) {
                const v = s1 * arr1[i] + s2 * arr2[i] + i;
                if (v < min) min = v;
                if (v > max) max = v;
            }
            best = Math.max(best, max - min);
        }
    }
    return best;
};
