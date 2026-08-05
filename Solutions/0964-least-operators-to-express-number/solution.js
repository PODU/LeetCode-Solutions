/**
 * @param {number} x
 * @param {number} target
 * @return {number}
 */
// base-x digit DP. Any optimal expression is a sum/difference of
var leastOpsExpressTarget = function(x, target) {
    let pos = 0, neg = 0, k = 0;
    while (target > 0) {
        const r = target % x;
        target = Math.floor(target / x);
        if (k === 0) {
            pos = r * 2; // r copies of x/x
            neg = (x - r) * 2; // borrow: (x - r) copies of x/x subtracted
        } else {
            const npos = Math.min(r * k + pos, (r + 1) * k + neg);
            const nneg = Math.min((x - r) * k + pos, (x - r - 1) * k + neg);
            pos = npos;
            neg = nneg;
        }
        k++;
    }
    return Math.min(pos, k + neg) - 1;
};
