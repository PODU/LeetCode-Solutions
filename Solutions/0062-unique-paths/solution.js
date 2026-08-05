/**
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
// the answer is the binomial coefficient C(m+n-2, m-1). Computed
var uniquePaths = function(m, n) {
    // choose the smaller count of factors: C(m+n-2, min(m,n)-1)
    const r = Math.min(m, n) - 1;
    const total = m + n - 2;

    let result = 1;
    for (let i = 1; i <= r; i++) {
        // result *= (total - r + i) / i, kept integral at every step
        result = (result * (total - r + i)) / i;
    }
    return Math.round(result);
};
