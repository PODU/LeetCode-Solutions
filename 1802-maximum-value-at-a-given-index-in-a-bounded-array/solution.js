/**
 * @param {number} n
 * @param {number} index
 * @param {number} maxSum
 * @return {number}
 */
var maxValue = function(n, index, maxSum) {
    const sideSum = (v, len) => { // sum of the `len` cells adjacent on one side, peak v excluded
        v = BigInt(v); len = BigInt(len);
        if (len < v) {
            // v-1, v-2, ..., v-len
            return (v - 1n + v - len) * len / 2n;
        }
        // full triangle (v-1 .. 1) plus (len-(v-1)) ones
        const tri = (v - 1n) * v / 2n;
        return tri + (len - (v - 1n));
    };
    const feasible = (v) => {
        const total = BigInt(v) + sideSum(v, index) + sideSum(v, n - 1 - index);
        return total <= BigInt(maxSum);
    };
    let lo = 1, hi = maxSum;
    while (lo < hi) {
        const mid = Math.ceil((lo + hi) / 2);
        if (feasible(mid)) lo = mid; else hi = mid - 1;
    }
    return lo;
};
